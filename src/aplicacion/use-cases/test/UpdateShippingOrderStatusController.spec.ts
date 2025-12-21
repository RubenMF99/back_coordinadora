import { Request, Response } from "express";
import { UpdateShippingOrderStatusController } from "../../../infrastructure/http/controllers/UpdateShippingOrderStatusController";
import { UpdateShippingOrderStatusUseCase } from "../../../aplicacion/use-cases/UpdateShippingOrderStatusUseCase";
import { getIO } from "../../../infrastructure/websocket/socket";

jest.mock("../../../infrastructure/websocket/socket", () => ({
  getIO: jest.fn(),
}));

describe("UpdateShippingOrderStatusController", () => {
  let controller: UpdateShippingOrderStatusController;
  let useCaseMock: jest.Mocked<UpdateShippingOrderStatusUseCase>;
  let req: Partial<Request>;
  let res: Partial<Response>;

  const emitMock = jest.fn();
  const toMock = jest.fn().mockReturnValue({ emit: emitMock });

  beforeEach(() => {
    (getIO as jest.Mock).mockReturnValue({
      to: toMock,
    });

    useCaseMock = {
      updateShippingOrderStatus: jest.fn(),
    } as any;

    controller = new UpdateShippingOrderStatusController(useCaseMock);

    req = {
      params: { id: "10" },
      body: { status: "shipped" },
    };

    res = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn(),
    };
  });

  it("actualiza el estado y emite evento por websocket", async () => {
    useCaseMock.updateShippingOrderStatus.mockResolvedValue({
      id: 10,
      status: "shipped",
      userId: 42,
    });

    await controller.updateStatus(req as Request, res as Response);

    expect(useCaseMock.updateShippingOrderStatus)
      .toHaveBeenCalledWith(10, "shipped");

    expect(toMock).toHaveBeenCalledWith("user-42");

    expect(emitMock).toHaveBeenCalledWith(
      "shipping-status-updated",
      expect.objectContaining({
        orderId: 10,
        status: "shipped",
        createdAt: expect.any(Date),
      })
    );

    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.json).toHaveBeenCalledWith({
      message: "Estado del envío actualizado correctamente",
    });
  });
});
