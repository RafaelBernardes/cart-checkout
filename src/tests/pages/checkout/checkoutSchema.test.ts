import {
  checkoutFormSchema,
  defaultCheckoutFormValues,
  toCheckoutDraft,
} from '@/pages/checkout/checkoutSchema';

describe('checkout schema', () => {
  it('accepts the default Brazilian guest checkout values', () => {
    expect(checkoutFormSchema.safeParse(defaultCheckoutFormValues).success).toBe(true);
  });

  it('requires a valid CPF', () => {
    const result = checkoutFormSchema.safeParse({
      ...defaultCheckoutFormValues,
      contact: {
        ...defaultCheckoutFormValues.contact,
        cpf: '123',
      },
    });

    expect(result.success).toBe(false);
  });

  it('requires a valid Brazilian phone number', () => {
    const result = checkoutFormSchema.safeParse({
      ...defaultCheckoutFormValues,
      contact: {
        ...defaultCheckoutFormValues.contact,
        phone: '1111',
      },
    });

    expect(result.success).toBe(false);
  });

  it('requires valid email, CEP and UF values', () => {
    const result = checkoutFormSchema.safeParse({
      ...defaultCheckoutFormValues,
      contact: {
        ...defaultCheckoutFormValues.contact,
        email: 'rafael',
      },
      shippingAddress: {
        ...defaultCheckoutFormValues.shippingAddress,
        postalCode: '123',
        state: 'ZZ',
      },
    });

    expect(result.success).toBe(false);
  });

  it('requires a valid birth date that is not in the future', () => {
    const result = checkoutFormSchema.safeParse({
      ...defaultCheckoutFormValues,
      contact: {
        ...defaultCheckoutFormValues.contact,
        birthDate: '2999-01-01',
      },
    });

    expect(result.success).toBe(false);
  });

  it('maps form values to a checkout draft', () => {
    const draft = toCheckoutDraft(
      {
        ...defaultCheckoutFormValues,
        paymentMethod: 'credit_card',
      },
      'BEMVINDO10',
    );

    expect(draft).toMatchObject({
      billingAddress: {
        sameAsShipping: true,
      },
      couponCode: 'BEMVINDO10',
      contact: {
        birthDate: '1990-01-15',
        cpf: '12345678909',
        phone: '11999999999',
      },
      paymentMethod: 'credit_card',
      shippingOptionId: 'standard',
    });
    expect(draft).not.toHaveProperty('card');
  });

  it('requires mock card data for credit and debit card methods', () => {
    const result = checkoutFormSchema.safeParse({
      ...defaultCheckoutFormValues,
      paymentMethod: 'credit_card',
      card: {
        holderName: '',
        number: '4111',
        expiry: '99/99',
        cvv: '1',
      },
    });

    expect(result.success).toBe(false);
  });

  it('does not require card data for Pix', () => {
    const result = checkoutFormSchema.safeParse({
      ...defaultCheckoutFormValues,
      paymentMethod: 'pix',
      card: {
        holderName: '',
        number: '',
        expiry: '',
        cvv: '',
      },
    });

    expect(result.success).toBe(true);
  });
});
