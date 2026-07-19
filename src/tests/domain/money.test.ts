import { createMoney, formatMoney, multiplyMoney } from '@/domain';

describe('money domain', () => {
  it('formats BRL values from minor units', () => {
    expect(formatMoney(createMoney(12990))).toBe('R$ 129,90');
  });

  it('rounds percentage calculations back to minor units', () => {
    expect(multiplyMoney(createMoney(999), 0.1)).toEqual(createMoney(100));
  });

  it('rejects decimal minor units', () => {
    expect(() => createMoney(10.5)).toThrow('Money amount must be represented in minor units.');
  });
});
