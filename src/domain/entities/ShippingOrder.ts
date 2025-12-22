export interface ShippingStatusHistory {
  status: string
  createdAt: Date
}

export interface ShippingOrder {
  id: number
  trackingNumber: string
  status: string
  origin: string
  destination: string
  history: ShippingStatusHistory[]
}
