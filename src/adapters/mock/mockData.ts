import {
  type BrazilianAddress,
  type Cart,
  type CheckoutDraft,
  createMoney,
  type PaymentMethodOption,
  type ShippingOption,
} from '../../domain';

export const MOCK_CART_ID = 'cart_demo_br_001';
export const WELCOME_COUPON_CODE = 'BEMVINDO10';

export const mockShippingAddress: BrazilianAddress = {
  postalCode: '01310-200',
  street: 'Avenida Paulista',
  number: '1000',
  complement: 'Conjunto 101',
  neighborhood: 'Bela Vista',
  city: 'Sao Paulo',
  state: 'SP',
  country: 'BR',
};

export const mockPaymentMethods: PaymentMethodOption[] = [
  {
    id: 'credit_card',
    label: 'Cartao de credito',
    description: 'Pagamento mockado sem coleta de dados sensiveis.',
    sensitiveDataRequired: false,
  },
  {
    id: 'debit_card',
    label: 'Cartao de debito',
    description: 'Pagamento mockado sem coleta de dados sensiveis.',
    sensitiveDataRequired: false,
  },
  {
    id: 'boleto',
    label: 'Boleto',
    description: 'Boleto simulado para demonstracao.',
    sensitiveDataRequired: false,
  },
  {
    id: 'pix',
    label: 'Pix',
    description: 'Pix simulado para demonstracao.',
    sensitiveDataRequired: false,
  },
];

export const mockShippingOptions: ShippingOption[] = [
  {
    id: 'standard',
    name: 'Entrega padrao',
    description: 'Entrega mockada em ate 6 dias uteis.',
    price: createMoney(1590),
    estimatedBusinessDays: {
      min: 4,
      max: 6,
    },
  },
  {
    id: 'express',
    name: 'Entrega expressa',
    description: 'Entrega mockada em ate 2 dias uteis.',
    price: createMoney(2990),
    estimatedBusinessDays: {
      min: 1,
      max: 2,
    },
  },
];

export function createMockCart(overrides: Partial<Cart> = {}): Cart {
  const firstItemTotal = createMoney(25990);
  const secondItemTotal = createMoney(17980);
  const subtotal = createMoney(
    firstItemTotal.amountInMinorUnits + secondItemTotal.amountInMinorUnits,
  );
  const discountTotal = createMoney(0);
  const shippingTotal = mockShippingOptions[0]?.price ?? createMoney(0);
  const total = createMoney(
    subtotal.amountInMinorUnits -
      discountTotal.amountInMinorUnits +
      shippingTotal.amountInMinorUnits,
  );

  return {
    id: MOCK_CART_ID,
    items: [
      {
        id: 'item_mochila_001',
        product: {
          id: 'prod_mochila_urbana',
          name: 'Mochila urbana impermeavel',
          image: {
            alt: 'Mochila urbana preta impermeavel',
            url: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62',
          },
          variant: {
            id: 'variant_preta_20l',
            name: 'Preta / 20L',
            attributes: [
              { label: 'Cor', value: 'Preta' },
              { label: 'Capacidade', value: '20L' },
            ],
          },
          unitPrice: createMoney(25990),
          previousUnitPrice: createMoney(31990),
          availability: 'available',
        },
        quantity: 1,
        lineTotal: firstItemTotal,
      },
      {
        id: 'item_camiseta_001',
        product: {
          id: 'prod_camiseta_algodao',
          name: 'Camiseta algodao premium',
          image: {
            alt: 'Camiseta branca de algodao premium',
            url: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab',
          },
          variant: {
            id: 'variant_branca_m',
            name: 'Branca / M',
            attributes: [
              { label: 'Cor', value: 'Branca' },
              { label: 'Tamanho', value: 'M' },
            ],
          },
          unitPrice: createMoney(8990),
          availability: 'limited',
        },
        quantity: 2,
        lineTotal: secondItemTotal,
      },
    ],
    totals: {
      subtotal,
      discountTotal,
      shippingTotal,
      total,
    },
    updatedAt: new Date('2026-07-18T22:00:00.000Z').toISOString(),
    ...overrides,
  };
}

export function createEmptyMockCart(): Cart {
  return createMockCart({
    items: [],
    totals: {
      subtotal: createMoney(0),
      discountTotal: createMoney(0),
      shippingTotal: createMoney(0),
      total: createMoney(0),
    },
  });
}

export function createMockCheckoutDraft(overrides: Partial<CheckoutDraft> = {}): CheckoutDraft {
  return {
    contact: {
      firstName: 'Rafael',
      lastName: 'Oliveira',
      email: 'rafael@example.com',
      phone: '+55 11 99999-9999',
      cpf: '12345678909',
      birthDate: '1990-01-15',
    },
    shippingAddress: mockShippingAddress,
    billingAddress: {
      sameAsShipping: true,
    },
    shippingOptionId: 'standard',
    paymentMethod: 'pix',
    ...overrides,
  };
}
