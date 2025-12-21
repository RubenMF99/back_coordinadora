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

describe("Crear caso de uso de cotización", () => {
  let useCase: CreateQuotationUseCase;

  beforeEach(() => {
    jest.clearAllMocks();
    (redis.get as jest.Mock).mockResolvedValue(null);

    useCase = new CreateQuotationUseCase(
      rateRepositoryMock,
      quotationRepositoryMock as any
    );
  });

  it("Debería crear una cotización con el peso cobrado correcto", async () => {
    rateRepositoryMock.findRate.mockResolvedValue({
      id: 1,
      price: 20000,
    });

    quotationRepositoryMock.create.mockResolvedValue({
      id: 10,
      price: 20000,
    });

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

    
    expect(redis.get).toHaveBeenCalled();
    expect(rateRepositoryMock.findRate).toHaveBeenCalled();
    expect(quotationRepositoryMock.create).toHaveBeenCalled();
    expect(result.price).toBe(20000);
  });

  it("Debería lanzar RateNotFoundError cuando la tasa no existe", async () => {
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

    await expect(useCase.createQuotation(data))
      .rejects
      .toBeInstanceOf(RateNotFoundError);

    expect(redis.get).toHaveBeenCalled();
    expect(rateRepositoryMock.findRate).toHaveBeenCalled();
    expect(quotationRepositoryMock.create).not.toHaveBeenCalled();
  });
});
