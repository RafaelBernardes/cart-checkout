import { Stack, Text } from '@chakra-ui/react';
import { type UseFormReturn, useWatch } from 'react-hook-form';

import { formatMoney, type ShippingOption } from '../../domain';
import { type CheckoutFormValues } from '../../pages/checkout/checkoutSchema';
import { OptionCard } from './OptionCard';

interface ShippingOptionsSectionProps {
  form: UseFormReturn<CheckoutFormValues>;
  options: ShippingOption[];
}

export function ShippingOptionsSection({ form, options }: ShippingOptionsSectionProps) {
  const selected = useWatch({ control: form.control, name: 'shippingOptionId' });

  return (
    <Stack gap="4">
      <Text color="brand.text" fontWeight="semibold">
        Entrega
      </Text>
      <Stack gap="3">
        {options.map((option) => (
          <OptionCard
            checked={selected === option.id}
            key={option.id}
            name="shippingOptionId"
            onChange={() => {
              form.setValue('shippingOptionId', option.id, { shouldValidate: true });
            }}
            value={option.id}
          >
            <strong>{option.name}</strong> - {option.description} ({formatMoney(option.price)})
          </OptionCard>
        ))}
      </Stack>
    </Stack>
  );
}
