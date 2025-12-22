import { RateRepository } from '../../../../domain/repositories/RateRepository'

export const rateRepositoryMock: jest.Mocked<RateRepository> = {
  findRate: jest.fn(),
  findAll: jest.fn(),
}
