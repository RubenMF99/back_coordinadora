import { LoginUserUseCase } from '../LoginUserUseCase';

jest.mock('../../../infrastructure/auth/PasswordHasher', () => ({
  PasswordHasher: { compare: jest.fn() },
}));
jest.mock('../../../infrastructure/auth/JwtService', () => ({
  JwtService: { sign: jest.fn() },
}));

import { PasswordHasher } from '../../../infrastructure/auth/PasswordHasher';
import { JwtService } from '../../../infrastructure/auth/JwtService';

describe('Caso de uso: LoginUserUseCase', () => {
  let useCase: LoginUserUseCase;
  const userRepositoryMock = {
    findByEmail: jest.fn(),
  };

  beforeEach(() => {
    jest.clearAllMocks();
    useCase = new LoginUserUseCase(userRepositoryMock as any);
  });

  it('autentica y retorna token y usuario cuando credenciales válidas', async () => {
    userRepositoryMock.findByEmail.mockResolvedValue({
      id: 1,
      email: 'test@example.com',
      password: 'hashed-pass',
    });

    (PasswordHasher.compare as jest.Mock).mockResolvedValue(true);
    (JwtService.sign as jest.Mock).mockReturnValue('fake-token');

    const res = await useCase.authenticate('test@example.com', 'secret');

    expect(userRepositoryMock.findByEmail).toHaveBeenCalledWith('test@example.com');
    expect(PasswordHasher.compare).toHaveBeenCalledWith('secret', 'hashed-pass');
    expect(JwtService.sign).toHaveBeenCalled();
    expect(res.token).toBe('fake-token');
    expect(res.user.email).toBe('test@example.com');
  });

  it('lanza error cuando el usuario no existe', async () => {
    userRepositoryMock.findByEmail.mockResolvedValue(null);

    await expect(useCase.authenticate('nope@example.com', 'x'))
      .rejects
      .toThrow('Credenciales inválidas');
  });

  it('lanza error cuando la contraseña es inválida', async () => {
    userRepositoryMock.findByEmail.mockResolvedValue({
      id: 2,
      email: 'a@b.com',
      password: 'hashed',
    });

    (PasswordHasher.compare as jest.Mock).mockResolvedValue(false);

    await expect(useCase.authenticate('a@b.com', 'wrong'))
      .rejects
      .toThrow('Credenciales inválidas');
  });
});