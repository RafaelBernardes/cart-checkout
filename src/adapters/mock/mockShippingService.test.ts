import { mockShippingAddress } from './mockData';
import { MockShippingService } from './mockShippingService';

describe('MockShippingService', () => {
  it('returns shipping options that change the shipping amount', async () => {
    const service = new MockShippingService({ latencyMs: 0 });

    const options = await service.getShippingOptions('cart_demo_br_001', mockShippingAddress);

    expect(options).toHaveLength(2);
    expect(options.map((option) => option.price.amountInMinorUnits)).toEqual([1590, 2990]);
  });
});
