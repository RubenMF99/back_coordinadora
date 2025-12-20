export interface RateRepository {
  findRate(
    origin: string,
    destination: string,
    weight: number
  ): Promise<{ id: number; price: number } | null>;
}
