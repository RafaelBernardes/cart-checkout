import { type Cart } from '../domain';

export interface CartService {
  applyCoupon(cartId: string, couponCode: string): Promise<Cart>;
  getCart(cartId: string): Promise<Cart>;
  removeCoupon(cartId: string): Promise<Cart>;
  removeItem(cartId: string, itemId: string): Promise<Cart>;
  updateQuantity(cartId: string, itemId: string, quantity: number): Promise<Cart>;
}
