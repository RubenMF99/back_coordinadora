import { Request, Response } from "express";
import { UpdateShippingOrderStatusUseCase } from "../../../aplicacion/use-cases/UpdateShippingOrderStatusUseCase";

export class UpdateShippingOrderStatusController {
  constructor(
    private readonly updateShippingOrderStatusUseCase: UpdateShippingOrderStatusUseCase
  ) {}

  async updateStatus(req: Request, res: Response): Promise<Response> {
    try {
      const orderId = Number(req.params.id);
      const { status } = req.body;

      if (!status) {
        return res.status(400).json({
          message: "El estado es requerido",
        });
      }

      await this.updateShippingOrderStatusUseCase.updateShippingOrderStatus(
        orderId,
        status
      );

      return res.status(200).json({
        message: "Estado del envío actualizado correctamente",
      });
    } catch (error: any) {
      return res.status(400).json({
        message: error.message,
      });
    }
  }
}
