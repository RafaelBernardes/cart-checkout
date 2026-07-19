import { type CheckoutDraft, type SimulatedOrder } from '../domain';

export interface OrderService {
  createOrder(cartId: string, checkout: CheckoutDraft): Promise<SimulatedOrder>;
}
