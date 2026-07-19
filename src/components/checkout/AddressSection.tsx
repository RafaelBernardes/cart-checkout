import { SimpleGrid, Stack, Text } from '@chakra-ui/react';
import { type FieldErrors, type UseFormRegister } from 'react-hook-form';

import { type CheckoutFormValues } from '../../pages/checkout/checkoutSchema';
import { maskCep } from '../../pages/checkout/masks';
import { FormField } from './FormField';

type AddressPrefix = 'shippingAddress' | 'billingAddress';

interface AddressSectionProps {
  errors: FieldErrors<CheckoutFormValues>[AddressPrefix];
  register: UseFormRegister<CheckoutFormValues>;
  title: string;
  prefix: AddressPrefix;
}

export function AddressSection({ errors, prefix, register, title }: AddressSectionProps) {
  return (
    <Stack gap="4">
      <Text color="brand.text" fontWeight="semibold">
        {title}
      </Text>
      <SimpleGrid columns={{ base: 1, md: 2 }} gap="4">
        <FormField
          autoComplete="postal-code"
          error={errors?.postalCode?.message}
          inputMode="numeric"
          label="CEP"
          mask={maskCep}
          maxLength={9}
          registration={register(`${prefix}.postalCode`)}
        />
        <FormField
          autoComplete="address-line1"
          error={errors?.street?.message}
          label="Rua"
          registration={register(`${prefix}.street`)}
        />
        <FormField
          autoComplete="address-line2"
          error={errors?.number?.message}
          label="Numero"
          registration={register(`${prefix}.number`)}
        />
        <FormField
          autoComplete="address-line3"
          error={errors?.complement?.message}
          label="Complemento"
          registration={register(`${prefix}.complement`)}
        />
        <FormField
          autoComplete="address-level3"
          error={errors?.neighborhood?.message}
          label="Bairro"
          registration={register(`${prefix}.neighborhood`)}
        />
        <FormField
          autoComplete="address-level2"
          error={errors?.city?.message}
          label="Cidade"
          registration={register(`${prefix}.city`)}
        />
        <FormField
          autoComplete="address-level1"
          error={errors?.state?.message}
          label="Estado"
          registration={register(`${prefix}.state`)}
        />
        <FormField
          autoComplete="country"
          error={errors?.country?.message}
          label="Pais"
          registration={register(`${prefix}.country`)}
        />
      </SimpleGrid>
    </Stack>
  );
}
