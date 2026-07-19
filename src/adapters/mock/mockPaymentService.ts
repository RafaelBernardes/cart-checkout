import { type PaymentMethodOption } from '../../domain';
import { type PaymentService } from '../../services';
import { createMockConfig, type MockApiConfig } from './config';
import { mockPaymentMethods } from './mockData';
import { runMockOperation } from './mockRuntime';

export class MockPaymentService implements PaymentService {
  private readonly config: MockApiConfig;

  constructor(config: Partial<MockApiConfig> = {}) {
    this.config = createMockConfig(config);
  }

  getPaymentMethods(): Promise<PaymentMethodOption[]> {
    return runMockOperation(this.config, () => mockPaymentMethods, []);
  }
}
