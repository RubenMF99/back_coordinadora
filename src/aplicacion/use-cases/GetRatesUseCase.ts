import { Rate, RateRepository } from '../../domain/repositories/RateRepository'

export class GetRatesUseCase {
  constructor(private rateRepository: RateRepository) {}

  async execute(): Promise<Rate[]> {
    return this.rateRepository.findAll()
  }
}
