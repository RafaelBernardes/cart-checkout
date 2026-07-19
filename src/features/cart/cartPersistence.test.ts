import { createEmptyMockCart, createMockCart } from '../../adapters/mock';
import { createCartStorageKey, loadPersistedCart, persistCart } from './cartPersistence';

class MemoryStorage implements Storage {
  private readonly values = new Map<string, string>();

  get length() {
    return this.values.size;
  }

  clear(): void {
    this.values.clear();
  }

  getItem(key: string): string | null {
    return this.values.get(key) ?? null;
  }

  key(index: number): string | null {
    return Array.from(this.values.keys())[index] ?? null;
  }

  removeItem(key: string): void {
    this.values.delete(key);
  }

  setItem(key: string, value: string): void {
    this.values.set(key, value);
  }
}

describe('cart persistence', () => {
  it('loads a persisted cart before the TTL expires', () => {
    const storage = new MemoryStorage();
    const key = createCartStorageKey('cart_demo_br_001');
    const cart = createMockCart();

    persistCart(storage, key, cart, 1_000);

    expect(loadPersistedCart(storage, key, 2_000)).toEqual(cart);
  });

  it('removes expired snapshots', () => {
    const storage = new MemoryStorage();
    const key = createCartStorageKey('cart_demo_br_001');

    persistCart(storage, key, createEmptyMockCart(), 1_000);

    expect(loadPersistedCart(storage, key, 1_000 + 30 * 60 * 1000 + 1)).toBeUndefined();
    expect(storage.getItem(key)).toBeNull();
  });
});
