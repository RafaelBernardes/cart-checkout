import { type CheckoutDraft, type SimulatedOrder } from '../../domain';
import { type OrderService } from '../../services';
import { createMockConfig, type MockApiConfig } from './config';
import { createEmptyMockCart, createMockCart } from './mockData';
import { runMockOperation } from './mockRuntime';

export class MockOrderService implements OrderService {
  private readonly config: MockApiConfig;

  constructor(config: Partial<MockApiConfig> = {}) {
    this.config = createMockConfig(config);
  }

  createOrder(_cartId: string, checkout: CheckoutDraft): Promise<SimulatedOrder> {
    return runMockOperation<SimulatedOrder>(
      this.config,
      () => ({
        id: `order_mock_${crypto.randomUUID()}`,
        checkout,
        createdAt: new Date().toISOString(),
        status: 'created',
        totals: createMockCart().totals,
      }),
      {
        id: 'order_mock_empty',
        checkout,
        createdAt: new Date().toISOString(),
        status: 'failed',
        totals: createEmptyMockCart().totals,
      },
    );
  }
}
