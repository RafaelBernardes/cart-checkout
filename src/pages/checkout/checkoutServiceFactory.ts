import {
  MockCheckoutService,
  MockOrderService,
  MockPaymentService,
  MockShippingService,
} from '../../adapters/mock';
import { getRuntimeConfig } from '../../config';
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
  const { mockLatencyMs, mockScenario } = getRuntimeConfig();

  return {
    checkoutService: new MockCheckoutService({ latencyMs: mockLatencyMs, scenario: mockScenario }),
    orderService: new MockOrderService({ latencyMs: mockLatencyMs, scenario: mockScenario }),
    paymentService: new MockPaymentService({ latencyMs: mockLatencyMs, scenario: mockScenario }),
    shippingService: new MockShippingService({ latencyMs: mockLatencyMs, scenario: mockScenario }),
  };
}
