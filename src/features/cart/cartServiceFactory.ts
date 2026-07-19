import { MOCK_CART_ID, MockCartService } from '../../adapters/mock';
import { type Cart } from '../../domain';
import { type CartService } from '../../services';
import { createCartStorageKey, loadPersistedCart } from './cartPersistence';

export const DEFAULT_CART_ID = MOCK_CART_ID;

export interface CreateCartServiceOptions {
  cartId?: string;
  scenario?: 'success' | 'empty' | 'error';
  storage?: Storage;
}

export function createCartService({
  cartId = DEFAULT_CART_ID,
  scenario = 'success',
  storage,
}: CreateCartServiceOptions = {}): CartService {
  const persistedCart = storage
    ? loadPersistedCart(storage, createCartStorageKey(cartId))
    : undefined;

  return new MockCartService({ latencyMs: 300, scenario }, persistedCart);
}

export function createCartServiceWithInitialCart(initialCart: Cart): CartService {
  return new MockCartService({ latencyMs: 0, scenario: 'success' }, initialCart);
}
