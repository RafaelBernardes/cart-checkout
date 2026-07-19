import { type CheckoutDraft, type CheckoutValidationResult } from '../domain';

export interface CheckoutService {
  validateCheckout(draft: CheckoutDraft): Promise<CheckoutValidationResult>;
}
