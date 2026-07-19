import { maskCardExpiry } from '@/pages/checkout/masks';

describe('checkout masks', () => {
  it('formats card expiry as MM/YY from typed digits', () => {
    expect(maskCardExpiry('0826')).toBe('08/26');
  });

  it('converts native month input values to MM/YY', () => {
    expect(maskCardExpiry('2026-08')).toBe('08/26');
  });
});
