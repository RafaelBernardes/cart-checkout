export type PaymentMethodType = 'credit_card' | 'debit_card' | 'boleto' | 'pix';

export interface PaymentMethodOption {
  id: PaymentMethodType;
  label: string;
  description: string;
  sensitiveDataRequired: false;
}
