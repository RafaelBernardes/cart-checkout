import { Stack, Text } from '@chakra-ui/react';
import { type UseFormReturn, useWatch } from 'react-hook-form';

import { type PaymentMethodOption } from '../../domain';
import { type CheckoutFormValues } from '../../pages/checkout/checkoutSchema';
import { MockCardFields } from './MockCardFields';
import { OptionCard } from './OptionCard';

interface PaymentMethodSectionProps {
  form: UseFormReturn<CheckoutFormValues>;
  options: PaymentMethodOption[];
}

export function PaymentMethodSection({ form, options }: PaymentMethodSectionProps) {
  const selected = useWatch({ control: form.control, name: 'paymentMethod' });

  return (
    <Stack gap="4">
      <Text color="brand.text" fontWeight="semibold">
        Pagamento
      </Text>
      <Stack gap="3">
        {options.map((option) => (
          <OptionCard
            checked={selected === option.id}
            expandedContent={
              option.id === 'credit_card' || option.id === 'debit_card' ? (
                <MockCardFields form={form} />
              ) : undefined
            }
            key={option.id}
            name="paymentMethod"
            onChange={() => {
              form.setValue('paymentMethod', option.id, { shouldValidate: true });
            }}
            value={option.id}
          >
            <strong>{option.label}</strong> - {option.description}
          </OptionCard>
        ))}
      </Stack>
      <Text color="brand.mutedForeground" fontSize="sm">
        Nenhum dado sensivel de pagamento sera coletado nesta versao mockada.
      </Text>
    </Stack>
  );
}
