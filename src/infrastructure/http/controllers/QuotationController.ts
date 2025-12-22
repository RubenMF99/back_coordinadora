import { Request, Response } from 'express'
import { PostgresRateRepository } from '../../database/postgres/repositories/PostgresRateRepositoryPG'
import { PostgresQuotationRepository } from '../../database/postgres/repositories/PostgresQuotationRepositoryPG'
import { CreateQuotationUseCase } from '../../../aplicacion/use-cases/CreateQuotationUseCase'
import { DomainError } from '../../../domain/errors/DomainError'
import { GetRatesUseCase } from '../../../aplicacion/use-cases/GetRatesUseCase'

export class QuotationController {
  static async quote(req: Request, res: Response) {
    try {
      const user = (req as any).user

      const useCase = new CreateQuotationUseCase(
        new PostgresRateRepository(),
        new PostgresQuotationRepository()
      )

      const quotation = await useCase.createQuotation({
        ...req.body,
        userId: user.id,
      })

      return res.status(201).json(quotation)
    } catch (error) {
      console.error('❌ ERROR REAL:', error)
      if (error instanceof DomainError) {
        return res.status(error.statusCode).json({
          error: error.code,
          message: error.message,
        })
      }

      return res.status(500).json({
        error: 'INTERNAL_ERROR',
        message: 'Unexpected error',
      })
    }
  }

  static async getRates(_req: Request, res: Response) {
    try {
      const useCase = new GetRatesUseCase(new PostgresRateRepository())
      const rates = await useCase.execute()

      return res.status(200).json(rates)
    } catch (error) {
      console.error('❌ ERROR REAL:', error)
      return res.status(500).json({
        error: 'INTERNAL_ERROR',
        message: 'Unexpected error',
      })
    }
  }
}
