import { SimpleGrid, Stack, Text } from '@chakra-ui/react';
import { type UseFormReturn } from 'react-hook-form';

import { type CheckoutFormValues } from '../../pages/checkout/checkoutSchema';
import { maskBrazilianPhone, maskCpf } from '../../pages/checkout/masks';
import { FormField } from './FormField';

interface ContactSectionProps {
  form: UseFormReturn<CheckoutFormValues>;
}

export function ContactSection({ form }: ContactSectionProps) {
  const {
    formState: { errors },
    register,
  } = form;

  return (
    <Stack gap="4">
      <Text color="brand.text" fontWeight="semibold">
        Identificacao e contato
      </Text>
      <SimpleGrid columns={{ base: 1, md: 2 }} gap="4">
        <FormField
          autoComplete="given-name"
          error={errors.contact?.firstName?.message}
          label="Nome"
          registration={register('contact.firstName')}
        />
        <FormField
          autoComplete="family-name"
          error={errors.contact?.lastName?.message}
          label="Sobrenome"
          registration={register('contact.lastName')}
        />
        <FormField
          autoComplete="email"
          error={errors.contact?.email?.message}
          inputMode="email"
          label="E-mail"
          registration={register('contact.email')}
          type="email"
        />
        <FormField
          autoComplete="tel"
          error={errors.contact?.phone?.message}
          inputMode="numeric"
          label="Telefone"
          mask={maskBrazilianPhone}
          maxLength={15}
          registration={register('contact.phone')}
        />
        <FormField
          autoComplete="off"
          error={errors.contact?.cpf?.message}
          inputMode="numeric"
          label="CPF"
          mask={maskCpf}
          maxLength={14}
          registration={register('contact.cpf')}
        />
        <FormField
          autoComplete="bday"
          error={errors.contact?.birthDate?.message}
          label="Data de nascimento"
          registration={register('contact.birthDate')}
          type="date"
        />
      </SimpleGrid>
    </Stack>
  );
}
