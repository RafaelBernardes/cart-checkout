import { ServiceError } from '../../domain';
import { type MockApiConfig } from './config';

export async function runMockOperation<T>(
  config: MockApiConfig,
  operation: () => T,
  emptyValue: T,
): Promise<T> {
  if (config.latencyMs > 0) {
    await new Promise((resolve) => {
      globalThis.setTimeout(resolve, config.latencyMs);
    });
  }

  if (config.scenario === 'error') {
    throw new ServiceError('NETWORK_ERROR', 'Mock API error.');
  }

  if (config.scenario === 'empty') {
    return emptyValue;
  }

  return operation();
}
