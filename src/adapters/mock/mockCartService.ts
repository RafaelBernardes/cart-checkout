import { type Cart, createMoney, ServiceError } from '../../domain';
import { type CartService } from '../../services';
import { createMockConfig, type MockApiConfig } from './config';
import { createEmptyMockCart, createMockCart, WELCOME_COUPON_CODE } from './mockData';
import { runMockOperation } from './mockRuntime';

export class MockCartService implements CartService {
  private cart: Cart;

  private readonly config: MockApiConfig;

  constructor(config: Partial<MockApiConfig> = {}, initialCart = createMockCart()) {
    this.config = createMockConfig(config);
    this.cart = initialCart;
  }

  applyCoupon(cartId: string, couponCode: string): Promise<Cart> {
    return runMockOperation(
      this.config,
      () => {
        this.assertCart(cartId);

        if (couponCode.trim().toUpperCase() !== WELCOME_COUPON_CODE) {
          throw new ServiceError('COUPON_INVALID', 'Cupom invalido.');
        }

        const discountTotal = createMoney(
          Math.round(this.cart.totals.subtotal.amountInMinorUnits * 0.1),
        );
        this.cart = {
          ...this.cart,
          coupon: {
            code: WELCOME_COUPON_CODE,
            discountType: 'percentage',
            discountValue: 10,
            label: '10% de desconto',
          },
          totals: {
            ...this.cart.totals,
            discountTotal,
            total: createMoney(
              this.cart.totals.subtotal.amountInMinorUnits -
                discountTotal.amountInMinorUnits +
                this.cart.totals.shippingTotal.amountInMinorUnits,
            ),
          },
          updatedAt: new Date().toISOString(),
        };

        return this.cart;
      },
      createEmptyMockCart(),
    );
  }

  getCart(cartId: string): Promise<Cart> {
    return runMockOperation(
      this.config,
      () => {
        this.assertCart(cartId);
        return this.cart;
      },
      createEmptyMockCart(),
    );
  }

  removeCoupon(cartId: string): Promise<Cart> {
    return runMockOperation(
      this.config,
      () => {
        this.assertCart(cartId);
        this.cart = {
          id: this.cart.id,
          items: this.cart.items,
          totals: {
            ...this.cart.totals,
            discountTotal: createMoney(0),
            total: createMoney(
              this.cart.totals.subtotal.amountInMinorUnits +
                this.cart.totals.shippingTotal.amountInMinorUnits,
            ),
          },
          updatedAt: new Date().toISOString(),
        };

        return this.cart;
      },
      createEmptyMockCart(),
    );
  }

  removeItem(cartId: string, itemId: string): Promise<Cart> {
    return runMockOperation(
      this.config,
      () => {
        this.assertCart(cartId);
        this.cart = this.recalculateCart({
          ...this.cart,
          items: this.cart.items.filter((item) => item.id !== itemId),
        });

        return this.cart;
      },
      createEmptyMockCart(),
    );
  }

  updateQuantity(cartId: string, itemId: string, quantity: number): Promise<Cart> {
    return runMockOperation(
      this.config,
      () => {
        this.assertCart(cartId);

        this.cart = this.recalculateCart({
          ...this.cart,
          items:
            quantity < 1
              ? this.cart.items.filter((item) => item.id !== itemId)
              : this.cart.items.map((item) =>
                  item.id === itemId
                    ? {
                        ...item,
                        lineTotal: createMoney(
                          item.product.unitPrice.amountInMinorUnits * quantity,
                        ),
                        quantity,
                      }
                    : item,
                ),
        });

        return this.cart;
      },
      createEmptyMockCart(),
    );
  }

  private assertCart(cartId: string): void {
    if (cartId !== this.cart.id) {
      throw new ServiceError('NOT_FOUND', 'Carrinho nao encontrado.');
    }
  }

  private recalculateCart(cart: Cart): Cart {
    const subtotal = createMoney(
      cart.items.reduce((total, item) => total + item.lineTotal.amountInMinorUnits, 0),
    );
    const discountTotal = cart.coupon
      ? createMoney(Math.round(subtotal.amountInMinorUnits * 0.1))
      : createMoney(0);

    return {
      ...cart,
      totals: {
        ...cart.totals,
        discountTotal,
        subtotal,
        total: createMoney(
          subtotal.amountInMinorUnits -
            discountTotal.amountInMinorUnits +
            cart.totals.shippingTotal.amountInMinorUnits,
        ),
      },
      updatedAt: new Date().toISOString(),
    };
  }
}
