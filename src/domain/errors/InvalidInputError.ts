import { DomainError } from './DomainError';

export class InvalidInputError extends DomainError {
  readonly code = 'INVALID_INPUT';
  readonly statusCode = 400;

  constructor(message = 'Datos de entrada inválidos') {
    super(message);
  }
}
