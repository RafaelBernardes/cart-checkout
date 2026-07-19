import { type CartTotals } from './cart';
import { createMoney, type Money } from './money';

export function applyShippingToTotals(totals: CartTotals, shippingTotal: Money): CartTotals {
  return {
    ...totals,
    shippingTotal,
    total: createMoney(
      totals.subtotal.amountInMinorUnits -
        totals.discountTotal.amountInMinorUnits +
        shippingTotal.amountInMinorUnits,
    ),
  };
}
