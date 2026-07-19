import { type PaymentMethodOption } from '../domain';

export interface PaymentService {
  getPaymentMethods(): Promise<PaymentMethodOption[]>;
}
