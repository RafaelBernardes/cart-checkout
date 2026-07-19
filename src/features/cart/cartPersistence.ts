import { type Cart } from '../../domain';

const CART_STORAGE_VERSION = 1;
export const CART_STORAGE_TTL_MS = 30 * 60 * 1000;

export interface PersistedCartSnapshot {
  cart: Cart;
  expiresAt: number;
  version: typeof CART_STORAGE_VERSION;
}

export interface CartStorage {
  getItem(key: string): string | null;
  removeItem(key: string): void;
  setItem(key: string, value: string): void;
}

export function createCartStorageKey(cartId: string): string {
  return `cart-checkout:cart:${cartId}`;
}

export function loadPersistedCart(
  storage: CartStorage,
  key: string,
  now = Date.now(),
): Cart | undefined {
  const rawValue = storage.getItem(key);

  if (!rawValue) {
    return undefined;
  }

  try {
    const snapshot = JSON.parse(rawValue) as Partial<PersistedCartSnapshot>;

    if (snapshot.version !== CART_STORAGE_VERSION || !snapshot.cart || !snapshot.expiresAt) {
      storage.removeItem(key);
      return undefined;
    }

    if (snapshot.expiresAt <= now) {
      storage.removeItem(key);
      return undefined;
    }

    return snapshot.cart;
  } catch {
    storage.removeItem(key);
    return undefined;
  }
}

export function persistCart(storage: CartStorage, key: string, cart: Cart, now = Date.now()): void {
  const snapshot: PersistedCartSnapshot = {
    cart,
    expiresAt: now + CART_STORAGE_TTL_MS,
    version: CART_STORAGE_VERSION,
  };

  storage.setItem(key, JSON.stringify(snapshot));
}
