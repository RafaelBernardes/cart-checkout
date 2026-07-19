export type MockScenario = 'success' | 'empty' | 'error';

export interface MockApiConfig {
  latencyMs: number;
  scenario: MockScenario;
}

export const DEFAULT_MOCK_CONFIG: MockApiConfig = {
  latencyMs: 300,
  scenario: 'success',
};

export function createMockConfig(overrides: Partial<MockApiConfig> = {}): MockApiConfig {
  return {
    ...DEFAULT_MOCK_CONFIG,
    ...overrides,
  };
}
