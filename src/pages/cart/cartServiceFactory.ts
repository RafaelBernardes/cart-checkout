import { MOCK_CART_ID, MockCartService } from '../../adapters/mock';
import { getRuntimeConfig } from '../../config';
import { type Cart } from '../../domain';
import { type CartService } from '../../services';
import { createCartStorageKey, loadPersistedCart } from './cartPersistence';

export const DEFAULT_CART_ID = MOCK_CART_ID;

export interface CreateCartServiceOptions {
  cartId?: string;
  latencyMs?: number;
  scenario?: 'success' | 'empty' | 'error';
  storage?: Storage;
}

export function createCartService({
  cartId = DEFAULT_CART_ID,
  latencyMs,
  scenario,
  storage,
}: CreateCartServiceOptions = {}): CartService {
  const runtimeConfig = getRuntimeConfig();
  const persistedCart = storage
    ? loadPersistedCart(storage, createCartStorageKey(cartId))
    : undefined;

  return new MockCartService(
    {
      latencyMs: latencyMs ?? runtimeConfig.mockLatencyMs,
      scenario: scenario ?? runtimeConfig.mockScenario,
    },
    persistedCart,
  );
}

export function createCartServiceWithInitialCart(initialCart: Cart): CartService {
  return new MockCartService({ latencyMs: 0, scenario: 'success' }, initialCart);
}
