import { Request, Response, NextFunction } from 'express'

export const validateQuotation = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  if (!req.body || typeof req.body !== 'object') {
    return res.status(400).json({
      error: 'INVALID_INPUT',
      message: 'Request body es requerido',
    })
  }

  const { origin, destination } = req.body
  const dimensions = req.body.dimensions || req.body
  const { realWeight } = req.body
  const { height, width, length } = dimensions

  const numericFields: Record<string, unknown> = {
    realWeight,
    height,
    width,
    length,
  }

  for (const [key, value] of Object.entries(numericFields)) {
    if (value === undefined || Number.isNaN(Number(value))) {
      return res.status(400).json({
        error: 'INVALID_INPUT',
        message: `${key} debe ser un número válido`,
      })
    }
  }

  if (!origin || !destination) {
    return res.status(400).json({
      error: 'INVALID_INPUT',
      message: 'origin y destination son obligatorios',
    })
  }

  req.body.realWeight = Number(realWeight)
  req.body.height = Number(height)
  req.body.width = Number(width)
  req.body.length = Number(length)

  next()
}
