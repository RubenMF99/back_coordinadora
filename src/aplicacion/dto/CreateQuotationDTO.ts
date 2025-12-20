export interface CreateQuotationDTO {
  userId: number;

  origin: string;
  destination: string;

  realWeight: number;
  height: number;
  width: number;
  length: number;

  originAddressId: number;
  destinationAddressId: number;
}
