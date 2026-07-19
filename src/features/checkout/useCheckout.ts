import { zodResolver } from '@hookform/resolvers/zod';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { useForm, type UseFormReturn, useWatch } from 'react-hook-form';

import {
  applyShippingToTotals,
  type Cart,
  type CartTotals,
  createMoney,
  type PaymentMethodOption,
  type ShippingOption,
  type SimulatedOrder,
} from '../../domain';
import { useCart } from '../cart';
import { DEFAULT_CART_ID } from '../cart/cartServiceFactory';
import {
  checkoutFormSchema,
  type CheckoutFormValues,
  defaultCheckoutFormValues,
  toCheckoutDraft,
} from './checkoutSchema';
import { type CheckoutServices, createCheckoutServices } from './checkoutServiceFactory';

type CheckoutStatus = 'idle' | 'loading_options' | 'submitting' | 'success' | 'error';

export interface UseCheckoutResult {
  form: UseFormReturn<CheckoutFormValues>;
  order: SimulatedOrder | undefined;
  orderTotals: CartTotals | undefined;
  paymentMethods: PaymentMethodOption[];
  selectedShippingOption: ShippingOption | undefined;
  shippingOptions: ShippingOption[];
  status: CheckoutStatus;
  submitError: string | undefined;
  submitCheckout: () => Promise<void>;
}

export function useCheckout(servicesOverride?: CheckoutServices): UseCheckoutResult {
  const cartState = useCart();
  const services = useMemo(() => servicesOverride ?? createCheckoutServices(), [servicesOverride]);
  const [shippingOptions, setShippingOptions] = useState<ShippingOption[]>([]);
  const [paymentMethods, setPaymentMethods] = useState<PaymentMethodOption[]>([]);
  const [status, setStatus] = useState<CheckoutStatus>('idle');
  const [submitError, setSubmitError] = useState<string | undefined>(undefined);
  const [order, setOrder] = useState<SimulatedOrder | undefined>(undefined);

  const form = useForm<CheckoutFormValues>({
    defaultValues: defaultCheckoutFormValues,
    mode: 'onBlur',
    resolver: zodResolver(checkoutFormSchema),
  });

  const shippingOptionId = useWatch({ control: form.control, name: 'shippingOptionId' });
  const selectedShippingOption = shippingOptions.find((option) => option.id === shippingOptionId);
  const cart = cartState.cart;

  const orderTotals = useMemo(
    () => getOrderTotals(cart, selectedShippingOption),
    [cart, selectedShippingOption],
  );

  useEffect(() => {
    let active = true;

    async function loadOptions() {
      setStatus('loading_options');
      setSubmitError(undefined);

      try {
        const cartId = cart?.id ?? DEFAULT_CART_ID;
        const [shipping, payments] = await Promise.all([
          services.shippingService.getShippingOptions(
            cartId,
            defaultCheckoutFormValues.shippingAddress,
          ),
          services.paymentService.getPaymentMethods(),
        ]);

        if (!active) {
          return;
        }

        setShippingOptions(shipping);
        setPaymentMethods(payments);
        setStatus('idle');
      } catch (error) {
        if (!active) {
          return;
        }

        setSubmitError(error instanceof Error ? error.message : 'Erro ao carregar checkout.');
        setStatus('error');
      }
    }

    void loadOptions();

    return () => {
      active = false;
    };
  }, [cart, services]);

  const submitCheckout = useCallback(async () => {
    if (!cart) {
      setSubmitError('Carrinho indisponivel.');
      setStatus('error');
      return;
    }

    const valid = await form.trigger();

    if (!valid) {
      setSubmitError('Revise os campos destacados.');
      setStatus('error');
      return;
    }

    setStatus('submitting');
    setSubmitError(undefined);

    try {
      const draft = toCheckoutDraft(form.getValues(), cart.coupon?.code);
      const validation = await services.checkoutService.validateCheckout(draft);

      if (!validation.valid) {
        setSubmitError(validation.issues.map((issue) => issue.message).join(' '));
        setStatus('error');
        return;
      }

      setOrder(await services.orderService.createOrder(cart.id, draft));
      setStatus('success');
    } catch (error) {
      setSubmitError(
        error instanceof Error ? error.message : 'Nao foi possivel finalizar o pedido.',
      );
      setStatus('error');
    }
  }, [cart, form, services]);

  return {
    form,
    order,
    orderTotals,
    paymentMethods,
    selectedShippingOption,
    shippingOptions,
    status,
    submitCheckout,
    submitError,
  };
}

function getOrderTotals(cart: Cart | undefined, shippingOption: ShippingOption | undefined) {
  if (!cart) {
    return undefined;
  }

  return applyShippingToTotals(cart.totals, shippingOption?.price ?? createMoney(0));
}
