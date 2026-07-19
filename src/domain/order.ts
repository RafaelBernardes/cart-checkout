import { type CartTotals } from './cart';
import { type CheckoutDraft } from './checkout';

export type OrderStatus = 'created' | 'failed';

export interface SimulatedOrder {
  id: string;
  checkout: CheckoutDraft;
  status: OrderStatus;
  totals: CartTotals;
  createdAt: string;
}
