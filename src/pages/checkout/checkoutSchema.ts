import { z } from 'zod';

import { type BrazilianAddress, type CheckoutDraft } from '../../domain';
import {
  isValidBrazilianPhone,
  isValidBrazilianState,
  isValidCep,
  isValidCpf,
  onlyDigits,
} from './validation';

const requiredText = 'Campo obrigatorio.';
const requiredString = z.string().trim().min(1, requiredText);

export const brazilianAddressSchema = z.object({
  postalCode: z.string().trim().refine(isValidCep, 'Informe um CEP valido.'),
  street: z.string().trim().min(2, requiredText),
  number: requiredString,
  complement: z.string(),
  neighborhood: z.string().trim().min(2, requiredText),
  city: z.string().trim().min(2, requiredText),
  state: z
    .string()
    .trim()
    .length(2, 'Use a sigla do estado.')
    .refine(isValidBrazilianState, 'Informe uma UF valida.'),
  country: z.literal('BR'),
});

export const checkoutFormSchema = z
  .object({
    contact: z.object({
      firstName: z.string().trim().min(2, requiredText),
      lastName: z.string().trim().min(2, requiredText),
      email: z.email('Informe um e-mail valido.'),
      phone: z
        .string()
        .refine((value) => /^[\d()\-\s]+$/.test(value), 'Use somente numeros no telefone.')
        .refine(isValidBrazilianPhone, 'Informe um telefone valido.'),
      cpf: z.string().refine(isValidCpf, 'Informe um CPF valido.'),
      birthDate: z.string().refine(isValidBirthDate, 'Informe uma data de nascimento valida.'),
    }),
    shippingAddress: brazilianAddressSchema,
    billingSameAsShipping: z.boolean(),
    billingAddress: brazilianAddressSchema,
    shippingOptionId: z.string().min(1, 'Selecione uma opcao de entrega.'),
    paymentMethod: z.enum(['credit_card', 'debit_card', 'boleto', 'pix']),
    card: z.object({
      holderName: z.string(),
      number: z.string(),
      expiry: z.string(),
      cvv: z.string(),
    }),
  })
  .superRefine((values, context) => {
    if (values.paymentMethod !== 'credit_card' && values.paymentMethod !== 'debit_card') {
      return;
    }

    if (values.card.holderName.trim().length < 2) {
      context.addIssue({
        code: 'custom',
        message: 'Informe o nome impresso no cartao.',
        path: ['card', 'holderName'],
      });
    }

    if (!/^\d{16}$/.test(onlyDigits(values.card.number))) {
      context.addIssue({
        code: 'custom',
        message: 'Informe os 16 numeros do cartao mockado.',
        path: ['card', 'number'],
      });
    }

    if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(values.card.expiry)) {
      context.addIssue({
        code: 'custom',
        message: 'Informe a validade no formato MM/YY.',
        path: ['card', 'expiry'],
      });
    }

    if (!/^\d{3,4}$/.test(values.card.cvv)) {
      context.addIssue({
        code: 'custom',
        message: 'Informe um CVV mockado valido.',
        path: ['card', 'cvv'],
      });
    }
  });

export type CheckoutFormValues = z.infer<typeof checkoutFormSchema>;

const defaultBrazilianAddress = {
  postalCode: '01310-200',
  street: 'Avenida Paulista',
  number: '1000',
  complement: '',
  neighborhood: 'Bela Vista',
  city: 'Sao Paulo',
  state: 'SP',
  country: 'BR',
} satisfies CheckoutFormValues['shippingAddress'];

export const defaultCheckoutFormValues: CheckoutFormValues = {
  contact: {
    firstName: 'Rafael',
    lastName: 'Oliveira',
    email: 'rafael@example.com',
    phone: '(11) 99999-9999',
    cpf: '123.456.789-09',
    birthDate: '1990-01-15',
  },
  shippingAddress: defaultBrazilianAddress,
  billingSameAsShipping: true,
  billingAddress: defaultBrazilianAddress,
  shippingOptionId: 'standard',
  paymentMethod: 'pix',
  card: {
    holderName: 'Cliente Mock',
    number: '4111 1111 1111 1111',
    expiry: '12/30',
    cvv: '123',
  },
};

export function toCheckoutDraft(values: CheckoutFormValues, couponCode?: string): CheckoutDraft {
  return {
    contact: {
      ...values.contact,
      phone: onlyDigits(values.contact.phone),
      cpf: onlyDigits(values.contact.cpf),
    },
    shippingAddress: toBrazilianAddress(values.shippingAddress),
    billingAddress: values.billingSameAsShipping
      ? { sameAsShipping: true }
      : {
          sameAsShipping: false,
          address: toBrazilianAddress(values.billingAddress),
        },
    shippingOptionId: values.shippingOptionId,
    paymentMethod: values.paymentMethod,
    ...(couponCode ? { couponCode } : {}),
  };
}

function isValidBirthDate(value: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return false;
  }

  const [year = 0, month = 0, day = 0] = value.split('-').map(Number);
  const date = new Date(`${value}T00:00:00`);

  if (Number.isNaN(date.getTime())) {
    return false;
  }

  const matchesInput =
    date.getFullYear() === year && date.getMonth() === month - 1 && date.getDate() === day;

  return matchesInput && date <= new Date();
}

function toBrazilianAddress(address: CheckoutFormValues['shippingAddress']): BrazilianAddress {
  const complement = address.complement.trim();

  return {
    postalCode: address.postalCode,
    street: address.street,
    number: address.number,
    neighborhood: address.neighborhood,
    city: address.city,
    state: address.state,
    country: address.country,
    ...(complement ? { complement } : {}),
  };
}
