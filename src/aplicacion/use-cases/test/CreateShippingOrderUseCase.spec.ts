import { CreateShippingOrderUseCase } from '../CreateShippingOrderUseCase'
import { quotationRepositoryMock } from './mocks/QuotationRepository.mock'
import { shippingOrderRepositoryMock } from './mocks/ShippingOrderRepository.mock'
import { QuotationNotFoundError } from '../../../domain/errors/QuotationNotFoundError'
import { QuotationAlreadyUsedError } from '../../../domain/errors/QuotationAlreadyUsedError'

describe('Caso de uso: Crear orden de envío', () => {
  let useCase: CreateShippingOrderUseCase

  beforeEach(() => {
    jest.clearAllMocks()

    useCase = new CreateShippingOrderUseCase(
      quotationRepositoryMock as any,
      shippingOrderRepositoryMock as any
    )
  })

  it('debe crear una orden de envío cuando la cotización existe y pertenece al usuario', async () => {
    quotationRepositoryMock.findById.mockResolvedValue({
      id: 1,
      user_id: 10,
      origin: 'BOG',
      destination: 'MED',
    })

    shippingOrderRepositoryMock.findByQuotationId.mockResolvedValue(null)

    shippingOrderRepositoryMock.create.mockResolvedValue({
      id: 1,
      quotation_id: 1,
      tracking_number: 'TRK-ABC12345',
      status: 'pending',
    })
    const result = await useCase.createOrder(10, 1)

    expect(quotationRepositoryMock.findById).toHaveBeenCalledWith(1)
    expect(shippingOrderRepositoryMock.findByQuotationId).toHaveBeenCalledWith(
      1
    )
    expect(shippingOrderRepositoryMock.create).toHaveBeenCalled()

    expect(result.status).toBe('pending')
    expect(result.tracking_number).toContain('TRK-')
    expect(result.origin).toBe('BOG')
    expect(result.destination).toBe('MED')
  })

  it('debe lanzar QuotationNotFoundError cuando la cotización no existe', async () => {
    quotationRepositoryMock.findById.mockResolvedValue(null)

    await expect(useCase.createOrder(10, 99)).rejects.toBeInstanceOf(
      QuotationNotFoundError
    )

    expect(shippingOrderRepositoryMock.create).not.toHaveBeenCalled()
  })

  it('debe lanzar QuotationNotFoundError cuando la cotización no pertenece al usuario autenticado', async () => {
    quotationRepositoryMock.findById.mockResolvedValue({
      id: 1,
      user_id: 999,
      origin: 'BOG',
      destination: 'MED',
    })

    await expect(useCase.createOrder(10, 1)).rejects.toBeInstanceOf(
      QuotationNotFoundError
    )

    expect(shippingOrderRepositoryMock.create).not.toHaveBeenCalled()
  })

  it('debe lanzar QuotationAlreadyUsedError cuando la cotización ya fue utilizada', async () => {
    quotationRepositoryMock.findById.mockResolvedValue({
      id: 1,
      user_id: 10,
      origin: 'BOG',
      destination: 'MED',
    })

    shippingOrderRepositoryMock.findByQuotationId.mockResolvedValue({
      id: 5,
      quotation_id: 1,
    })

    await expect(useCase.createOrder(10, 1)).rejects.toBeInstanceOf(
      QuotationAlreadyUsedError
    )

    expect(shippingOrderRepositoryMock.create).not.toHaveBeenCalled()
  })
})
