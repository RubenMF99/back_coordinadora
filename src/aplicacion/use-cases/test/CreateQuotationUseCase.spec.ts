import { CreateQuotationUseCase } from "../CreateQuotationUseCase";
import { rateRepositoryMock } from "./mocks/RateRepository.mock";
import { quotationRepositoryMock } from "./mocks/QuotationRepository.mock";
import { redis } from "../../../infrastructure/cache/redis";
import { RateNotFoundError } from "../../../domain/errors/RateNotFoundError";

jest.mock("../../../infrastructure/cache/redis", () => ({
  redis: {
    get: jest.fn(),
    set: jest.fn(),
  },
}));

describe("CreateQuotationUseCase", () => {
  let useCase: CreateQuotationUseCase;

  beforeEach(() => {
    jest.clearAllMocks();
    (redis.get as jest.Mock).mockResolvedValue(null);

    useCase = new CreateQuotationUseCase(
      rateRepositoryMock,
      quotationRepositoryMock as any
    );
  });

  it("should create a quotation with correct charged weight", async () => {
    // Arrange
    rateRepositoryMock.findRate.mockResolvedValue({
      id: 1,
      price: 20000,
    });

    quotationRepositoryMock.create.mockResolvedValue({
      id: 10,
      price: 20000,
    });

    // Act
    const result = await useCase.createQuotation({
      userId: 1,
      origin: "BOG",
      destination: "MED",
      realWeight: 3,
      height: 50,
      width: 40,
      length: 30,
      originAddressId: 1,
      destinationAddressId: 2,
    });

    // Assert
    expect(redis.get).toHaveBeenCalled();
    expect(rateRepositoryMock.findRate).toHaveBeenCalled();
    expect(quotationRepositoryMock.create).toHaveBeenCalled();
    expect(result.price).toBe(20000);
  });

  it("should throw RateNotFoundError when rate does not exist", async () => {
    // Arrange
    rateRepositoryMock.findRate.mockResolvedValue(null);

    const data = {
      userId: 1,
      origin: "BOG",
      destination: "MED",
      realWeight: 10,
      height: 100,
      width: 100,
      length: 100,
      originAddressId: 1,
      destinationAddressId: 2,
    };

    // Act + Assert
    await expect(useCase.createQuotation(data))
      .rejects
      .toBeInstanceOf(RateNotFoundError);

    expect(redis.get).toHaveBeenCalled();
    expect(rateRepositoryMock.findRate).toHaveBeenCalled();
    expect(quotationRepositoryMock.create).not.toHaveBeenCalled();
  });
});
