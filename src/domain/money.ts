export const DEFAULT_CURRENCY = 'BRL' as const;
export const DEFAULT_LOCALE = 'pt-BR' as const;

export type CurrencyCode = typeof DEFAULT_CURRENCY;

export interface Money {
  amountInMinorUnits: number;
  currency: CurrencyCode;
}

export function createMoney(amountInMinorUnits: number, currency = DEFAULT_CURRENCY): Money {
  if (!Number.isInteger(amountInMinorUnits)) {
    throw new Error('Money amount must be represented in minor units.');
  }

  return {
    amountInMinorUnits,
    currency,
  };
}

export function addMoney(values: Money[]): Money {
  return createMoney(
    values.reduce((total, value) => total + value.amountInMinorUnits, 0),
    DEFAULT_CURRENCY,
  );
}

export function subtractMoney(left: Money, right: Money): Money {
  return createMoney(left.amountInMinorUnits - right.amountInMinorUnits, left.currency);
}

export function multiplyMoney(value: Money, multiplier: number): Money {
  return createMoney(Math.round(value.amountInMinorUnits * multiplier), value.currency);
}

export function formatMoney(value: Money, locale = DEFAULT_LOCALE): string {
  return new Intl.NumberFormat(locale, {
    currency: value.currency,
    style: 'currency',
  }).format(value.amountInMinorUnits / 100);
}
