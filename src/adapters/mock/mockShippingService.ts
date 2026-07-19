import { type BrazilianAddress, type ShippingOption } from '../../domain';
import { type ShippingService } from '../../services';
import { createMockConfig, type MockApiConfig } from './config';
import { mockShippingOptions } from './mockData';
import { runMockOperation } from './mockRuntime';

export class MockShippingService implements ShippingService {
  private readonly config: MockApiConfig;

  constructor(config: Partial<MockApiConfig> = {}) {
    this.config = createMockConfig(config);
  }

  getShippingOptions(cartId: string, address: BrazilianAddress): Promise<ShippingOption[]> {
    void cartId;
    void address;

    return runMockOperation(this.config, () => mockShippingOptions, []);
  }
}
