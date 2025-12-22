import { Rate, RateRepository } from '../../domain/repositories/RateRepository'
import { PostgresQuotationRepository } from '../../infrastructure/database/postgres/repositories/PostgresQuotationRepositoryPG'
import { redis } from '../../infrastructure/cache/redis'
import { CreateQuotationDTO } from '../dto/CreateQuotationDTO'
import { RateNotFoundError } from '../../domain/errors/RateNotFoundError'

export class CreateQuotationUseCase {
  constructor(
    private rateRepository: RateRepository,
    private quotationRepository: PostgresQuotationRepository
  ) {}

  async createQuotation(data: CreateQuotationDTO) {
    const { height, width, length } = data

    const volumetricWeight = (height * width * length) / 2500

    const chargedWeight = Math.ceil(Math.max(data.realWeight, volumetricWeight))

    const cacheKey = `rate:${data.origin}:${data.destination}:${chargedWeight}`
    let rate = await redis.get(cacheKey)

    let rateData: Pick<Rate, 'id' | 'price'>

    if (rate) {
      rateData = JSON.parse(rate) as Pick<Rate, 'id' | 'price'>
    } else {
      rateData = await this.rateRepository.findRate(
        data.origin,
        data.destination,
        chargedWeight
      )

      if (!rateData) {
        throw new RateNotFoundError(
          data.origin,
          data.destination,
          chargedWeight
        )
      }

      await redis.set(cacheKey, JSON.stringify(rateData), 'EX', 300)
    }

    const quotation = await this.quotationRepository.create({
      realWeight: data.realWeight,
      volumetricWeight,
      chargedWeight,
      height: data.height,
      width: data.width,
      length: data.length,
      origin: data.origin,
      destination: data.destination,
      price: rateData.price,
      userId: data.userId,
      rateId: rateData.id,
    })

    return quotation
  }
}
