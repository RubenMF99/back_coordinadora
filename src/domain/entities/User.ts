export class User {
  constructor(
    public readonly id: number | null,
    public readonly firstName: string,
    public readonly lastName: string,
    public readonly email: string,
    public readonly phone: string,
    public readonly password: string
  ) {}
}
