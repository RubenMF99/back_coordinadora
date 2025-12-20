import { DomainError } from './DomainError';

export class RateNotFoundError extends DomainError {
  readonly code = 'RATE_NOT_FOUND';
  readonly statusCode = 404;

  constructor(
    origin?: string,
    destination?: string,
    weight?: number
  ) {
    super('No existe una tarifa para el origen, destino y peso seleccionados');
  }
}
