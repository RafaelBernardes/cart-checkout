export type ServiceErrorCode =
  | 'NETWORK_ERROR'
  | 'NOT_FOUND'
  | 'VALIDATION_ERROR'
  | 'COUPON_INVALID'
  | 'MOCK_EMPTY_RESPONSE'
  | 'UNKNOWN_ERROR';

export interface ServiceErrorDetails {
  cause?: unknown;
  fieldErrors?: Record<string, string>;
}

export class ServiceError extends Error {
  readonly code: ServiceErrorCode;

  readonly details: ServiceErrorDetails | undefined;

  constructor(code: ServiceErrorCode, message: string, details?: ServiceErrorDetails) {
    super(message);
    this.name = 'ServiceError';
    this.code = code;
    this.details = details;
  }
}

export function normalizeServiceError(error: unknown): ServiceError {
  if (error instanceof ServiceError) {
    return error;
  }

  if (error instanceof Error) {
    return new ServiceError('UNKNOWN_ERROR', error.message, { cause: error });
  }

  return new ServiceError('UNKNOWN_ERROR', 'Unexpected service error.', { cause: error });
}
