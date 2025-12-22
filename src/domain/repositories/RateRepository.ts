export interface Rate {
  id: number
  origin: string
  destination: string
  minWeight: number
  maxWeight: number
  price: number
}

export interface RateRepository {
  findRate(
    origin: string,
    destination: string,
    weight: number
  ): Promise<Pick<Rate, 'id' | 'price'> | null>

  findAll(): Promise<Rate[]>
}
