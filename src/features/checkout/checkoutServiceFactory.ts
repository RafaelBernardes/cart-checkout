import {
  MockCheckoutService,
  MockOrderService,
  MockPaymentService,
  MockShippingService,
} from '../../adapters/mock';
import {
  type CheckoutService,
  type OrderService,
  type PaymentService,
  type ShippingService,
} from '../../services';

export interface CheckoutServices {
  checkoutService: CheckoutService;
  orderService: OrderService;
  paymentService: PaymentService;
  shippingService: ShippingService;
}

export function createCheckoutServices(): CheckoutServices {
  return {
    checkoutService: new MockCheckoutService({ latencyMs: 250 }),
    orderService: new MockOrderService({ latencyMs: 350 }),
    paymentService: new MockPaymentService({ latencyMs: 200 }),
    shippingService: new MockShippingService({ latencyMs: 200 }),
  };
}
