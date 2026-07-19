import { type CheckoutDraft, type CheckoutValidationResult } from '../../domain';
import { type CheckoutService } from '../../services';
import { createMockConfig, type MockApiConfig } from './config';
import { runMockOperation } from './mockRuntime';

export class MockCheckoutService implements CheckoutService {
  private readonly config: MockApiConfig;

  constructor(config: Partial<MockApiConfig> = {}) {
    this.config = createMockConfig(config);
  }

  validateCheckout(draft: CheckoutDraft): Promise<CheckoutValidationResult> {
    return runMockOperation(
      this.config,
      () => ({
        issues: this.getValidationIssues(draft),
        valid: this.getValidationIssues(draft).length === 0,
      }),
      {
        issues: [],
        valid: false,
      },
    );
  }

  private getValidationIssues(draft: CheckoutDraft): CheckoutValidationResult['issues'] {
    const issues: CheckoutValidationResult['issues'] = [];

    if (!draft.contact.email.includes('@')) {
      issues.push({ field: 'contact.email', message: 'Informe um e-mail valido.' });
    }

    if (draft.contact.cpf.replace(/\D/g, '').length !== 11) {
      issues.push({ field: 'contact.cpf', message: 'Informe um CPF valido.' });
    }

    if (!/^\d{4}-\d{2}-\d{2}$/.test(draft.contact.birthDate)) {
      issues.push({
        field: 'contact.birthDate',
        message: 'Informe uma data de nascimento valida.',
      });
    }

    return issues;
  }
}
