export interface ShippingOrderRepository {
  create(data: {
    quotationId: number;
    trackingNumber: string;
    status: string;
  }): Promise<any>;

  findByQuotationId(quotationId: number): Promise<any | null>;
  findByIdWithHistory(orderId: number, userId: number): Promise<any | null>;
  updateStatus(orderId: number, newStatus: string): Promise<{id: number; status: string; userId: number}>;
}
