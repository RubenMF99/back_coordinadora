import { DomainError } from './DomainError';

export class QuotationNotFoundError extends DomainError {
  readonly code = 'QUOTATION_NOT_FOUND';
  readonly statusCode = 404;

  constructor() {
    super('La cotización no existe');
  }
}
