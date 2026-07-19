import { SimpleGrid, Stack, Text } from '@chakra-ui/react';
import { useEffect } from 'react';
import { type UseFormReturn } from 'react-hook-form';

import { type CheckoutFormValues } from '../../pages/checkout/checkoutSchema';
import { maskCardCvv, maskCardExpiry, maskCardNumber } from '../../pages/checkout/masks';
import { FormField } from './FormField';

interface MockCardFieldsProps {
  form: UseFormReturn<CheckoutFormValues>;
}

export function MockCardFields({ form }: MockCardFieldsProps) {
  const {
    formState: { errors },
    getValues,
    register,
    setValue,
  } = form;

  useEffect(() => {
    const normalizedExpiry = maskCardExpiry(getValues('card.expiry'));

    setValue('card.expiry', normalizedExpiry);
  }, [getValues, setValue]);

  return (
    <Stack gap="4">
      <Text color="brand.text" fontWeight="semibold">
        Dados mockados do cartao
      </Text>
      <Text color="brand.mutedForeground" fontSize="sm">
        Estes dados sao usados apenas para demonstracao e nao serao persistidos.
      </Text>
      <SimpleGrid columns={{ base: 1, md: 2 }} gap="4">
        <FormField
          autoComplete="off"
          error={errors.card?.holderName?.message}
          label="Nome no cartao"
          registration={register('card.holderName')}
        />
        <FormField
          autoComplete="off"
          error={errors.card?.number?.message}
          inputMode="numeric"
          label="Numero do cartao"
          mask={maskCardNumber}
          maxLength={19}
          registration={register('card.number')}
        />
        <FormField
          autoComplete="off"
          error={errors.card?.expiry?.message}
          inputMode="numeric"
          label="Validade"
          mask={maskCardExpiry}
          maxLength={5}
          registration={register('card.expiry')}
        />
        <FormField
          autoComplete="off"
          error={errors.card?.cvv?.message}
          inputMode="numeric"
          label="CVV"
          mask={maskCardCvv}
          maxLength={4}
          registration={register('card.cvv')}
        />
      </SimpleGrid>
    </Stack>
  );
}
