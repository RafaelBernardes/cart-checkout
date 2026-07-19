import { createContext, useContext } from 'react';

import { type Cart } from '../../domain';

export type CartStatus = 'idle' | 'loading' | 'success' | 'empty' | 'error';

export interface CartState {
  cart: Cart | undefined;
  couponCode: string;
  errorMessage: string | undefined;
  status: CartStatus;
}

export interface CartContextValue extends CartState {
  applyCoupon: () => Promise<void>;
  clearCoupon: () => Promise<void>;
  loadCart: () => Promise<void>;
  removeItem: (itemId: string) => Promise<void>;
  retry: () => Promise<void>;
  setCouponCode: (couponCode: string) => void;
  updateQuantity: (itemId: string, quantity: number) => Promise<void>;
}

export const CartContext = createContext<CartContextValue | null>(null);

export function useCart(): CartContextValue {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error('useCart must be used within CartProvider.');
  }

  return context;
}
