import { DomainError } from './DomainError';

export class QuotationAlreadyUsedError extends DomainError {
  readonly code = 'QUOTATION_ALREADY_USED';
  readonly statusCode = 409;

  constructor() {
    super('La cotización ya fue utilizada para crear una orden');
  }
}
