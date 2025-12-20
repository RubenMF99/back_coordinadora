export interface QuotationRepository {
  create(data: any): Promise<any>;
  findById(id: number): Promise<any | null>;
}
