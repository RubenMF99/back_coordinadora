export const validateShippingOrder = (req, res, next) => {
  if (!req.body || isNaN(Number(req.body.quotationId))) {
    return res.status(400).json({
      error: 'INVALID_INPUT',
      message: 'quotationId es requerido y debe ser numérico',
    });
  }
  next();
};
