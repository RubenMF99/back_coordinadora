export interface ShippingOrderRepository {
  create(data: {
    quotationId: number;
    trackingNumber: string;
    status: string;
  }): Promise<any>;

  findByQuotationId(quotationId: number): Promise<any | null>;
}
