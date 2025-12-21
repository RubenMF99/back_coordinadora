import { Request, Response } from "express";
import { GetShippingOrderTrackingUseCase } from "../../../aplicacion/use-cases/GetShippingOrderTrackingUseCase";

export class ShippingOrderTrackingController {
  constructor(
    private readonly getShippingOrderTrackingUseCase: GetShippingOrderTrackingUseCase
  ) {}

  async getTracking(req: Request, res: Response): Promise<Response> {
    try {
      const orderId = Number(req.params.id);

      const user = (req as any).user;
      if (!user) {
        return res.status(401).json({ message: "No autenticado" });
      }
      const userId = user.id;
      const tracking =
        await this.getShippingOrderTrackingUseCase.getTrackingByOrderId(
          orderId,
          userId
        );

      return res.status(200).json(tracking);
    } catch (error: any) {
      return res.status(404).json({
        message: error.message,
      });
    }
  }
}
