import { CreateShippingOrderUseCase } from '../CreateShippingOrderUseCase';
import { quotationRepositoryMock } from './mocks/QuotationRepository.mock';
import { shippingOrderRepositoryMock } from './mocks/ShippingOrderRepository.mock';
import { QuotationNotFoundError } from '../../../domain/errors/QuotationNotFoundError';
import { QuotationAlreadyUsedError } from '../../../domain/errors/QuotationAlreadyUsedError';

describe('Caso de uso: Crear orden de envío', () => {
  let useCase: CreateShippingOrderUseCase;

  beforeEach(() => {
    jest.clearAllMocks();

    useCase = new CreateShippingOrderUseCase(
      quotationRepositoryMock as any,
      shippingOrderRepositoryMock as any
    );
  });

  it('debe crear una orden de envío cuando la cotización existe y pertenece al usuario', async () => {
    // Arrange
    quotationRepositoryMock.findById.mockResolvedValue({
      id: 1,
      user_id: 10,
    });

    shippingOrderRepositoryMock.findByQuotationId.mockResolvedValue(null);

    shippingOrderRepositoryMock.create.mockResolvedValue({
      id: 1,
      quotation_id: 1,
      tracking_number: 'TRK-ABC12345',
      status: 'pending',
    });

    // Act
    const result = await useCase.createOrder(10, 1);

    // Assert
    expect(quotationRepositoryMock.findById).toHaveBeenCalledWith(1);
    expect(shippingOrderRepositoryMock.findByQuotationId).toHaveBeenCalledWith(1);
    expect(shippingOrderRepositoryMock.create).toHaveBeenCalled();

    expect(result.status).toBe('pending');
    expect(result.tracking_number).toContain('TRK-');
  });

  it('debe lanzar QuotationNotFoundError cuando la cotización no existe', async () => {
    // Arrange
    quotationRepositoryMock.findById.mockResolvedValue(null);

    // Act + Assert
    await expect(useCase.createOrder(10, 99))
      .rejects
      .toBeInstanceOf(QuotationNotFoundError);

    expect(shippingOrderRepositoryMock.create).not.toHaveBeenCalled();
  });

  it('debe lanzar QuotationNotFoundError cuando la cotización no pertenece al usuario autenticado', async () => {
    // Arrange
    quotationRepositoryMock.findById.mockResolvedValue({
      id: 1,
      user_id: 999, // otro usuario
    });

    // Act + Assert
    await expect(useCase.createOrder(10, 1))
      .rejects
      .toBeInstanceOf(QuotationNotFoundError);

    expect(shippingOrderRepositoryMock.create).not.toHaveBeenCalled();
  });

  it('debe lanzar QuotationAlreadyUsedError cuando la cotización ya fue utilizada', async () => {
    // Arrange
    quotationRepositoryMock.findById.mockResolvedValue({
      id: 1,
      user_id: 10,
    });

    shippingOrderRepositoryMock.findByQuotationId.mockResolvedValue({
      id: 5,
      quotation_id: 1,
    });

    // Act + Assert
    await expect(useCase.createOrder(10, 1))
      .rejects
      .toBeInstanceOf(QuotationAlreadyUsedError);

    expect(shippingOrderRepositoryMock.create).not.toHaveBeenCalled();
  });
});
