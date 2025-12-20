import { Request, Response } from 'express';
import { CreateShippingOrderUseCase } from '../../../aplicacion/use-cases/CreateShippingOrderUseCase';
import { PostgresQuotationRepository } from '../../database/postgres/repositories/PostgresQuotationRepositoryPG';
import { PostgresShippingOrderRepository } from '../../database/postgres/repositories/PostgresShippingOrderRepositoryPG';

export class ShippingOrderController {
  static async create(req: Request, res: Response) {
    try {
      const user = (req as any).user;
      const { quotationId } = req.body;

      const useCase = new CreateShippingOrderUseCase(
        new PostgresQuotationRepository(),
        new PostgresShippingOrderRepository()
      );

      const order = await useCase.createOrder(user.id, Number(quotationId));

      return res.status(201).json(order);
    } catch (error) {
      throw error; 
    }
  }
}
