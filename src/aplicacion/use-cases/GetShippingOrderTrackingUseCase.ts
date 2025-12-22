import { ShippingOrderRepository } from '../../domain/repositories/ShippingOrderRepository'
import { ShippingOrder } from '../../domain/entities/ShippingOrder'

export class GetShippingOrderTrackingUseCase {
  constructor(
    private readonly shippingOrderRepository: ShippingOrderRepository
  ) {}

  async getTrackingByOrderId(
    orderId: number,
    userId: number
  ): Promise<ShippingOrder> {
    const order = await this.shippingOrderRepository.findByIdWithHistory(
      orderId,
      userId
    )

    if (!order) {
      throw new Error('Orden de envío no encontrada')
    }

    return {
      id: order.id,
      trackingNumber: order.tracking_number,
      status: order.status,
      origin: order.origin,
      destination: order.destination,
      history: order.history.map((h) => ({
        status: h.status,
        createdAt: h.created_at,
      })),
    }
  }
}
