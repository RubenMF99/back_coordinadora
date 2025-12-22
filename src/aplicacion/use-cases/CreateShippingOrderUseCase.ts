import { randomUUID } from 'crypto'
import { QuotationNotFoundError } from '../../domain/errors/QuotationNotFoundError'
import { QuotationAlreadyUsedError } from '../../domain/errors/QuotationAlreadyUsedError'

export class CreateShippingOrderUseCase {
  constructor(
    private quotationRepository: any,
    private shippingOrderRepository: any
  ) {}

  async createOrder(userId: number, quotationId: number) {
    const quotation = await this.quotationRepository.findById(quotationId)

    if (!quotation) {
      throw new QuotationNotFoundError()
    }

    if (quotation.user_id !== userId) {
      throw new QuotationNotFoundError()
    }

    const existingOrder = await this.shippingOrderRepository.findByQuotationId(
      quotationId
    )

    if (existingOrder) {
      throw new QuotationAlreadyUsedError()
    }

    const trackingNumber = `TRK-${randomUUID().slice(0, 8).toUpperCase()}`

    const order = await this.shippingOrderRepository.create({
      quotationId,
      trackingNumber,
      status: 'pending',
    })

    return {
      ...order,
      origin: quotation.origin,
      destination: quotation.destination,
    }
  }
}
