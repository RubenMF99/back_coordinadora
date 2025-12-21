import { ShippingOrderRepository } from "../../domain/repositories/ShippingOrderRepository";
import { emitShippingStatusUpdated } from "../../infrastructure/websocket/socketEvents";

export class UpdateShippingOrderStatusUseCase {
  constructor(
    private readonly shippingOrderRepository: ShippingOrderRepository
  ) {}

  async updateShippingOrderStatus(
    orderId: number,
    newStatus: string
  ): Promise<void> {
    const result = await this.shippingOrderRepository.updateStatus(
      orderId,
      newStatus
    );

    emitShippingStatusUpdated(result.userId, {
      orderId: result.id,
      status: result.status,
      createdAt: new Date(),
    });
  }
}
