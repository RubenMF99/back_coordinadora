import { Request, Response, NextFunction } from 'express';

export const validateQuotation = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  // 🛡️ Defensa básica
  if (!req.body || typeof req.body !== 'object') {
    return res.status(400).json({
      error: 'INVALID_INPUT',
      message: 'Request body es requerido',
    });
  }

  const {
    realWeight,
    height,
    width,
    length,
    origin,
    destination,
    originAddressId,
    destinationAddressId,
  } = req.body;

  const numericFields: Record<string, unknown> = {
    realWeight,
    height,
    width,
    length,
    originAddressId,
    destinationAddressId,
  };

  for (const [key, value] of Object.entries(numericFields)) {
    if (value === undefined || Number.isNaN(Number(value))) {
      return res.status(400).json({
        error: 'INVALID_INPUT',
        message: `${key} debe ser un número válido`,
      });
    }
  }

  if (!origin || !destination) {
    return res.status(400).json({
      error: 'INVALID_INPUT',
      message: 'origin y destination son obligatorios',
    });
  }

  next();
};
