import { Request, Response, NextFunction } from 'express';
import { DomainError } from '../../../domain/errors/DomainError';

export const errorHandler = (
  err: Error,
  req: Request,
  res: Response,
  _next: NextFunction
) => {
  if (err instanceof DomainError) {
    return res.status(err.statusCode).json({
      error: err.code,
      message: err.message,
    });
  }
  console.error('❌ Unhandled error:', err);

  return res.status(500).json({
    error: 'INTERNAL_ERROR',
    message: 'Unexpected error',
  });
};
