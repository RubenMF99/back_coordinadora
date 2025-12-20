import { RateRepository } from "../../domain/repositories/RateRepository";
import { PostgresQuotationRepository } from "../../infrastructure/database/postgres/repositories/PostgresQuotationRepositoryPG";
import { redis } from "../../infrastructure/cache/redis";
import { CreateQuotationDTO } from "../dto/CreateQuotationDTO";
import { RateNotFoundError } from "../../domain/errors/RateNotFoundError";

export class CreateQuotationUseCase {
  constructor(
    private rateRepository: RateRepository,
    private quotationRepository: PostgresQuotationRepository
  ) {}

  async createQuotation(data: CreateQuotationDTO) {
    const volumetricWeight = (data.height * data.width * data.length) / 2500;

    const chargedWeight = Math.ceil(
      Math.max(data.realWeight, volumetricWeight)
    );

    const cacheKey = `rate:${data.origin}:${data.destination}:${chargedWeight}`;
    let rate = await redis.get(cacheKey);

    let rateData;

    if (rate) {
      rateData = JSON.parse(rate);
    } else {
      rateData = await this.rateRepository.findRate(
        data.origin,
        data.destination,
        chargedWeight
      );

      if (!rateData) {
        throw new RateNotFoundError(
          data.origin,
          data.destination,
          chargedWeight
        );
      }

      await redis.set(cacheKey, JSON.stringify(rateData), "EX", 300);
    }

    const quotation = await this.quotationRepository.create({
      ...data,
      volumetricWeight,
      chargedWeight,
      price: rateData.price,
      rateId: rateData.id,
    });

    return quotation;
  }
}
