import { type Money } from './money';
import { type CartProduct } from './product';

export interface CartItem {
  id: string;
  product: CartProduct;
  quantity: number;
  lineTotal: Money;
}

export type CouponDiscountType = 'percentage' | 'fixed_amount' | 'free_shipping';

export interface Coupon {
  code: string;
  discountType: CouponDiscountType;
  discountValue: number;
  label: string;
}

export interface CartTotals {
  subtotal: Money;
  discountTotal: Money;
  shippingTotal: Money;
  total: Money;
}

export interface Cart {
  id: string;
  items: CartItem[];
  coupon?: Coupon;
  totals: CartTotals;
  updatedAt: string;
}
