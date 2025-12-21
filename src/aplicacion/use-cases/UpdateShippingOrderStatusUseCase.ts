import { ShippingOrderRepository } from "../../domain/repositories/ShippingOrderRepository";

export class UpdateShippingOrderStatusUseCase {
  constructor(
    private readonly shippingOrderRepository: ShippingOrderRepository
  ) {}

  async updateShippingOrderStatus(
    orderId: number,
    newStatus: string
  ): Promise<{
    id: number;
    status: string;
    userId: number;
  }> {
    const result = await this.shippingOrderRepository.updateStatus(
      orderId,
      newStatus
    );

    if (!result) {
      throw new Error("Orden de envío no encontrada");
    }

    return result;
  }
}
