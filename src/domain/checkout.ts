import { type BrazilianAddress, type CustomerContact } from './customer';
import { type PaymentMethodType } from './payment';

export interface CheckoutDraft {
  contact: CustomerContact;
  shippingAddress: BrazilianAddress;
  billingAddress:
    | {
        sameAsShipping: true;
      }
    | {
        sameAsShipping: false;
        address: BrazilianAddress;
      };
  shippingOptionId: string;
  paymentMethod: PaymentMethodType;
  couponCode?: string;
}

export interface CheckoutValidationIssue {
  field: string;
  message: string;
}

export interface CheckoutValidationResult {
  valid: boolean;
  issues: CheckoutValidationIssue[];
}
