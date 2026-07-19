import { type ReactNode, useCallback, useEffect, useMemo, useReducer } from 'react';

import { type Cart, normalizeServiceError } from '../../domain';
import { type CartService } from '../../services';
import { CartContext, type CartContextValue, type CartState, type CartStatus } from './cartContext';
import { createCartStorageKey, persistCart } from './cartPersistence';
import { createCartService, DEFAULT_CART_ID } from './cartServiceFactory';

type CartAction =
  | { type: 'load_started' }
  | { type: 'operation_started' }
  | { type: 'cart_loaded'; cart: Cart }
  | { type: 'cart_failed'; message: string }
  | { type: 'coupon_changed'; couponCode: string };

const initialState: CartState = {
  cart: undefined,
  couponCode: '',
  errorMessage: undefined,
  status: 'idle',
};

function getCartStatus(cart: Cart): CartStatus {
  return cart.items.length === 0 ? 'empty' : 'success';
}

function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case 'load_started':
      return { ...state, errorMessage: undefined, status: 'loading' };
    case 'operation_started':
      return { ...state, errorMessage: undefined };
    case 'cart_loaded':
      return {
        ...state,
        cart: action.cart,
        couponCode: action.cart.coupon?.code ?? state.couponCode,
        errorMessage: undefined,
        status: getCartStatus(action.cart),
      };
    case 'cart_failed':
      return { ...state, errorMessage: action.message, status: 'error' };
    case 'coupon_changed':
      return { ...state, couponCode: action.couponCode };
  }
}

interface CartProviderProps {
  cartId?: string;
  children: ReactNode;
  service?: CartService;
  storage?: Storage;
}

export function CartProvider({
  cartId = DEFAULT_CART_ID,
  children,
  service,
  storage = window.localStorage,
}: CartProviderProps) {
  const [state, dispatch] = useReducer(cartReducer, initialState);
  const cartService = useMemo(
    () => service ?? createCartService({ cartId, storage }),
    [cartId, service, storage],
  );
  const storageKey = useMemo(() => createCartStorageKey(cartId), [cartId]);

  const commitCart = useCallback(
    (cart: Cart) => {
      dispatch({ cart, type: 'cart_loaded' });
      persistCart(storage, storageKey, cart);
    },
    [storage, storageKey],
  );

  const runCartOperation = useCallback(
    async (operation: () => Promise<Cart>) => {
      dispatch({ type: 'operation_started' });

      try {
        commitCart(await operation());
      } catch (error) {
        dispatch({
          message: normalizeServiceError(error).message,
          type: 'cart_failed',
        });
      }
    },
    [commitCart],
  );

  const loadCart = useCallback(async () => {
    dispatch({ type: 'load_started' });

    try {
      commitCart(await cartService.getCart(cartId));
    } catch (error) {
      dispatch({
        message: normalizeServiceError(error).message,
        type: 'cart_failed',
      });
    }
  }, [cartId, cartService, commitCart]);

  useEffect(() => {
    void loadCart();
  }, [loadCart]);

  const value = useMemo<CartContextValue>(
    () => ({
      ...state,
      applyCoupon: () => runCartOperation(() => cartService.applyCoupon(cartId, state.couponCode)),
      clearCoupon: () => runCartOperation(() => cartService.removeCoupon(cartId)),
      loadCart,
      removeItem: (itemId: string) =>
        runCartOperation(() => cartService.removeItem(cartId, itemId)),
      retry: loadCart,
      setCouponCode: (couponCode: string) => {
        dispatch({ couponCode, type: 'coupon_changed' });
      },
      updateQuantity: (itemId: string, quantity: number) =>
        runCartOperation(() => cartService.updateQuantity(cartId, itemId, quantity)),
    }),
    [cartId, cartService, loadCart, runCartOperation, state],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}
