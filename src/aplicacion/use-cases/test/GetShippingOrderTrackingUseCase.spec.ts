import { GetShippingOrderTrackingUseCase } from '../GetShippingOrderTrackingUseCase'

describe('Caso de uso: Obtener tracking de orden de envío', () => {
  let useCase: GetShippingOrderTrackingUseCase
  const shippingOrderRepositoryMock = {
    findByIdWithHistory: jest.fn(),
  }

  beforeEach(() => {
    jest.clearAllMocks()
    useCase = new GetShippingOrderTrackingUseCase(
      shippingOrderRepositoryMock as any
    )
  })

  it('devuelve el tracking mapeado correctamente', async () => {
    shippingOrderRepositoryMock.findByIdWithHistory.mockResolvedValue({
      id: 1,
      tracking_number: 'TRK-ABC123',
      status: 'delivered',
      origin: 'BOG',
      destination: 'MED',
      history: [
        { status: 'pending', created_at: new Date('2025-01-01') },
        { status: 'delivered', created_at: new Date('2025-01-02') },
      ],
    })

    const result = await useCase.getTrackingByOrderId(1, 10)

    expect(
      shippingOrderRepositoryMock.findByIdWithHistory
    ).toHaveBeenCalledWith(1, 10)
    expect(result.id).toBe(1)
    expect(result.trackingNumber).toBe('TRK-ABC123')
    expect(result.origin).toBe('BOG')
    expect(result.destination).toBe('MED')
    expect(Array.isArray(result.history)).toBe(true)
    expect(result.history[0]).toHaveProperty('status', 'pending')
  })

  it('lanza error cuando la orden no existe', async () => {
    shippingOrderRepositoryMock.findByIdWithHistory.mockResolvedValue(null)

    await expect(useCase.getTrackingByOrderId(99, 10)).rejects.toThrow(
      'Orden de envío no encontrada'
    )
  })
})
