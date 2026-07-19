import { type MockScenario } from '../adapters/mock';
import { type BrandId } from '../white-label';

const DEFAULT_BRAND_ID: BrandId = 'aurora';
const DEFAULT_MOCK_SCENARIO: MockScenario = 'success';
const DEFAULT_MOCK_LATENCY_MS = 300;

export interface RuntimeConfig {
  brandId: BrandId;
  mockLatencyMs: number;
  mockScenario: MockScenario;
}

export function getRuntimeConfig(): RuntimeConfig {
  return {
    brandId: parseBrandId(readEnvValue('VITE_BRAND_ID')),
    mockLatencyMs: parseMockLatency(readEnvValue('VITE_MOCK_LATENCY_MS')),
    mockScenario: parseMockScenario(readEnvValue('VITE_MOCK_SCENARIO')),
  };
}

function readEnvValue(key: string): string | undefined {
  const env = import.meta.env as Record<string, unknown>;
  const value = env[key];

  return typeof value === 'string' ? value : undefined;
}

function parseBrandId(value: string | undefined): BrandId {
  return value === 'brisa' || value === 'aurora' ? value : DEFAULT_BRAND_ID;
}

function parseMockScenario(value: string | undefined): MockScenario {
  return value === 'empty' || value === 'error' || value === 'success'
    ? value
    : DEFAULT_MOCK_SCENARIO;
}

function parseMockLatency(value: string | undefined): number {
  if (!value) {
    return DEFAULT_MOCK_LATENCY_MS;
  }

  const parsedValue = Number(value);

  return Number.isFinite(parsedValue) && parsedValue >= 0 ? parsedValue : DEFAULT_MOCK_LATENCY_MS;
}
