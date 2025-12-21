import { Request, Response } from "express";
import { UpdateShippingOrderStatusUseCase } from "../../../aplicacion/use-cases/UpdateShippingOrderStatusUseCase";
import { getIO } from "../../websocket/socket";

export class UpdateShippingOrderStatusController {
  constructor(
    private readonly updateShippingOrderStatusUseCase: UpdateShippingOrderStatusUseCase
  ) {}

  async updateStatus(req: Request, res: Response): Promise<Response> {
    try {
      const orderId = Number(req.params.id);
      const { status } = req.body;

      const result =
        await this.updateShippingOrderStatusUseCase.updateShippingOrderStatus(
          orderId,
          status
        );

      const io = getIO();
      io.to(`user-${result.userId}`).emit("shipping-status-updated", {
        orderId: result.id,
        status: result.status,
        createdAt: new Date(),
      });

      return res.status(200).json({
        message: "Estado del envío actualizado correctamente",
      });
    } catch (error: any) {
      return res.status(404).json({
        message: error.message,
      });
    }
  }
}
