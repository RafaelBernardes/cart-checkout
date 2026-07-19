import { MockCheckoutService } from './mockCheckoutService';
import { createMockCheckoutDraft } from './mockData';

describe('MockCheckoutService', () => {
  it('accepts the default Brazilian guest checkout draft', async () => {
    const service = new MockCheckoutService({ latencyMs: 0 });

    await expect(service.validateCheckout(createMockCheckoutDraft())).resolves.toEqual({
      issues: [],
      valid: true,
    });
  });

  it('returns accessible field issues for invalid contact data', async () => {
    const service = new MockCheckoutService({ latencyMs: 0 });

    const result = await service.validateCheckout(
      createMockCheckoutDraft({
        contact: {
          firstName: 'Rafael',
          lastName: 'Oliveira',
          email: 'invalid',
          phone: '+55 11 99999-9999',
          cpf: '123',
          birthDate: '1990-01-15',
        },
      }),
    );

    expect(result.valid).toBe(false);
    expect(result.issues).toEqual([
      { field: 'contact.email', message: 'Informe um e-mail valido.' },
      { field: 'contact.cpf', message: 'Informe um CPF valido.' },
    ]);
  });
});
