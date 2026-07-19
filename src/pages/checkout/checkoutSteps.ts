export type CheckoutStepId = 'customer' | 'shipping' | 'payment' | 'review';

export interface CheckoutStep {
  id: CheckoutStepId;
  label: string;
  path: string;
}

export const checkoutSteps: CheckoutStep[] = [
  { id: 'customer', label: 'Dados do cliente', path: '/checkout/customer' },
  { id: 'shipping', label: 'Entrega', path: '/checkout/shipping' },
  { id: 'payment', label: 'Pagamento', path: '/checkout/payment' },
  { id: 'review', label: 'Resumo', path: '/checkout/review' },
];

export function isCheckoutStepId(value: string | undefined): value is CheckoutStepId {
  return checkoutSteps.some((step) => step.id === value);
}

export function getCheckoutStepIndex(stepId: CheckoutStepId): number {
  return checkoutSteps.findIndex((step) => step.id === stepId);
}

export function getNextCheckoutStep(stepId: CheckoutStepId): CheckoutStep | undefined {
  return checkoutSteps[getCheckoutStepIndex(stepId) + 1];
}

export function getPreviousCheckoutStep(stepId: CheckoutStepId): CheckoutStep | undefined {
  return checkoutSteps[getCheckoutStepIndex(stepId) - 1];
}
