import { ServiceError } from '../../domain';
import { MockCartService } from './mockCartService';
import { MOCK_CART_ID } from './mockData';

describe('MockCartService', () => {
  it('returns a realistic cart in the success scenario', async () => {
    const service = new MockCartService({ latencyMs: 0 });

    const cart = await service.getCart(MOCK_CART_ID);

    expect(cart.items).toHaveLength(2);
    expect(cart.totals.subtotal.amountInMinorUnits).toBe(43970);
    expect(cart.totals.total.amountInMinorUnits).toBe(45560);
  });

  it('applies the BEMVINDO10 coupon as a 10 percent discount', async () => {
    const service = new MockCartService({ latencyMs: 0 });

    const cart = await service.applyCoupon(MOCK_CART_ID, 'bemvindo10');

    expect(cart.coupon?.code).toBe('BEMVINDO10');
    expect(cart.totals.discountTotal.amountInMinorUnits).toBe(4397);
    expect(cart.totals.total.amountInMinorUnits).toBe(41163);
  });

  it('throws a standardized error for invalid coupons', async () => {
    const service = new MockCartService({ latencyMs: 0 });

    await expect(service.applyCoupon(MOCK_CART_ID, 'INVALIDO')).rejects.toEqual(
      new ServiceError('COUPON_INVALID', 'Cupom invalido.'),
    );
  });

  it('can simulate an empty cart response', async () => {
    const service = new MockCartService({ latencyMs: 0, scenario: 'empty' });

    const cart = await service.getCart(MOCK_CART_ID);

    expect(cart.items).toHaveLength(0);
    expect(cart.totals.total.amountInMinorUnits).toBe(0);
  });
});
