import { UpdateShippingOrderStatusUseCase } from "../UpdateShippingOrderStatusUseCase";
import { ShippingOrderRepository } from "../../../domain/repositories/ShippingOrderRepository";

describe("UpdateShippingOrderStatusUseCase", () => {
  let shippingOrderRepositoryMock: jest.Mocked<ShippingOrderRepository>;
  let useCase: UpdateShippingOrderStatusUseCase;

  beforeEach(() => {
    shippingOrderRepositoryMock = {
      updateStatus: jest.fn(),
      create: jest.fn(),
      findByQuotationId: jest.fn(),
      findByIdWithHistory: jest.fn(),
    };

    useCase = new UpdateShippingOrderStatusUseCase(
      shippingOrderRepositoryMock
    );
  });

  it("actualiza el estado de la orden y retorna la información", async () => {
    shippingOrderRepositoryMock.updateStatus.mockResolvedValue({
      id: 10,
      status: "shipped",
      userId: 42,
    });

    const result = await useCase.updateShippingOrderStatus(10, "shipped");

    expect(shippingOrderRepositoryMock.updateStatus)
      .toHaveBeenCalledWith(10, "shipped");

    expect(result).toEqual({
      id: 10,
      status: "shipped",
      userId: 42,
    });
  });

  it("lanza error si la orden no existe", async () => {
    shippingOrderRepositoryMock.updateStatus.mockResolvedValue(null as any);

    await expect(
      useCase.updateShippingOrderStatus(999, "shipped")
    ).rejects.toThrow("Orden de envío no encontrada");
  });
});
