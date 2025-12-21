import { RegisterUserUseCase } from '../RegisterUserUseCase';

jest.mock('bcrypt', () => ({
  hash: jest.fn(),
}));

import bcrypt from 'bcrypt';

describe('Caso de uso: RegisterUserUseCase', () => {
  let useCase: RegisterUserUseCase;
  const userRepositoryMock = {
    findByEmail: jest.fn(),
    create: jest.fn(),
  };

  beforeEach(() => {
    jest.clearAllMocks();
    useCase = new RegisterUserUseCase(userRepositoryMock as any);
  });

  it('registra un usuario nuevo y retorna el usuario creado', async () => {
    userRepositoryMock.findByEmail.mockResolvedValue(null);
    (bcrypt.hash as jest.Mock).mockResolvedValue('hashed-password');

    const createdUser = {
      id: 5,
      firstName: 'Juan',
      lastName: 'Perez',
      email: 'juan@example.com',
      phone: '123',
      password: 'hashed-password',
    };
    userRepositoryMock.create.mockResolvedValue(createdUser);

    const result = await useCase.register({
      firstName: 'Juan',
      lastName: 'Perez',
      email: 'juan@example.com',
      phone: '123',
      password: 'plain',
    });

    expect(userRepositoryMock.findByEmail).toHaveBeenCalledWith('juan@example.com');
    expect(bcrypt.hash).toHaveBeenCalledWith('plain', 10);
    expect(userRepositoryMock.create).toHaveBeenCalled();
    expect(result).toEqual(createdUser);
  });

  it('lanza error si el correo ya está registrado', async () => {
    userRepositoryMock.findByEmail.mockResolvedValue({ id: 1, email: 'exists@example.com' });

    await expect(useCase.register({
      firstName: 'X',
      lastName: 'Y',
      email: 'exists@example.com',
      phone: '0',
      password: 'p',
    })).rejects.toThrow('El correo ya está registrado');

    expect(userRepositoryMock.create).not.toHaveBeenCalled();
  });
});