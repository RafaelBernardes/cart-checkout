import { Button, Heading, Stack, Text } from '@chakra-ui/react';
import { useWatch } from 'react-hook-form';
import { Navigate, useNavigate, useParams } from 'react-router';

import { type CheckoutServices } from '../../pages/checkout/checkoutServiceFactory';
import {
  type CheckoutStepId,
  getNextCheckoutStep,
  getPreviousCheckoutStep,
  isCheckoutStepId,
} from '../../pages/checkout/checkoutSteps';
import { useCheckout } from '../../pages/checkout/useCheckout';
import { CartSummary } from '../cart';
import { SurfacePanel } from '../ui';
import { AddressSection } from './AddressSection';
import { CheckoutStepProgress } from './CheckoutStepProgress';
import { ContactSection } from './ContactSection';
import { PaymentMethodSection } from './PaymentMethodSection';
import { ShippingOptionsSection } from './ShippingOptionsSection';

interface CheckoutViewProps {
  services?: CheckoutServices;
}

export function CheckoutView({ services }: CheckoutViewProps) {
  const { step } = useParams();
  const navigate = useNavigate();
  const checkout = useCheckout(services);
  const {
    form,
    form: {
      formState: { errors },
      register,
    },
  } = checkout;
  const billingSameAsShipping = useWatch({
    control: form.control,
    name: 'billingSameAsShipping',
  });

  if (!isCheckoutStepId(step)) {
    return <Navigate replace to="/checkout/customer" />;
  }

  async function goNext(currentStep: CheckoutStepId) {
    const valid = await validateCurrentStep(currentStep);

    if (!valid) {
      return;
    }

    const nextStep = getNextCheckoutStep(currentStep);

    if (nextStep) {
      void navigate(nextStep.path);
    }
  }

  function goBack(currentStep: CheckoutStepId) {
    const previousStep = getPreviousCheckoutStep(currentStep);

    if (previousStep) {
      void navigate(previousStep.path);
      return;
    }

    void navigate('/cart');
  }

  async function validateCurrentStep(currentStep: CheckoutStepId) {
    if (currentStep === 'customer') {
      return form.trigger(['contact']);
    }

    if (currentStep === 'shipping') {
      return form.trigger(
        billingSameAsShipping
          ? ['shippingAddress', 'shippingOptionId']
          : ['shippingAddress', 'billingAddress', 'shippingOptionId'],
      );
    }

    if (currentStep === 'payment') {
      return form.trigger(['paymentMethod', 'card']);
    }

    return true;
  }

  function handlePay() {
    void checkout.submitCheckout();
  }

  return (
    <SurfacePanel>
      <Stack gap="6">
        <Stack gap="3">
          <Heading as="h2" size="lg">
            Checkout
          </Heading>
          <Text color="brand.mutedForeground">Compra como convidado para entrega no Brasil.</Text>
          <CheckoutStepProgress currentStep={step} />
        </Stack>

        {step === 'customer' ? <ContactSection form={form} /> : null}

        {step === 'shipping' ? (
          <>
            <AddressSection
              errors={errors.shippingAddress}
              prefix="shippingAddress"
              register={register}
              title="Endereco de entrega"
            />

            <label>
              <input type="checkbox" {...register('billingSameAsShipping')} />
              <Text as="span" color="brand.text" ml="2">
                Endereco de cobranca igual ao de entrega
              </Text>
            </label>

            {!billingSameAsShipping ? (
              <AddressSection
                errors={errors.billingAddress}
                prefix="billingAddress"
                register={register}
                title="Endereco de cobranca"
              />
            ) : null}

            <ShippingOptionsSection form={form} options={checkout.shippingOptions} />
          </>
        ) : null}

        {step === 'payment' ? (
          <PaymentMethodSection form={form} options={checkout.paymentMethods} />
        ) : null}

        {step === 'review' ? (
          <>
            {checkout.orderTotals ? (
              <CartSummary coupon={undefined} totals={checkout.orderTotals} />
            ) : null}

            {checkout.submitError ? (
              <Text color="red.600" role="alert">
                {checkout.submitError}
              </Text>
            ) : null}

            {checkout.order ? (
              <Text color="brand.text" role="status">
                Pedido simulado criado: {checkout.order.id}
              </Text>
            ) : null}
          </>
        ) : null}

        <Stack direction={{ base: 'column', sm: 'row' }} gap="3">
          <Button
            borderRadius="brandInteractive"
            onClick={() => {
              goBack(step);
            }}
            variant="outline"
          >
            Voltar
          </Button>
          {step === 'review' ? (
            <Button
              bg="brand.primary"
              borderRadius="brandInteractive"
              color="brand.primaryContrast"
              loading={checkout.status === 'submitting'}
              onClick={handlePay}
            >
              Pagar
            </Button>
          ) : (
            <Button
              bg="brand.primary"
              borderRadius="brandInteractive"
              color="brand.primaryContrast"
              onClick={() => {
                void goNext(step);
              }}
            >
              Continuar
            </Button>
          )}
        </Stack>
      </Stack>
    </SurfacePanel>
  );
}
