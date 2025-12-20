import { UserRepository } from '../../domain/repositories/UserRepository';
import { PasswordHasher } from '../../infrastructure/auth/PasswordHasher';
import { JwtService } from '../../infrastructure/auth/JwtService';

export class LoginUserUseCase {
  constructor(private userRepository: UserRepository) {}

  async authenticate(email: string, password: string) {
    const user = await this.userRepository.findByEmail(email);

    if (!user) {
      throw new Error('Credenciales inválidas');
    }

    const isValid = await PasswordHasher.compare(password, user.password);

    if (!isValid) {
      throw new Error('Credenciales inválidas');
    }

    const token = JwtService.sign({
      id: user.id,
      email: user.email,
    });

    return {
      token,
      user: {
        id: user.id,
        email: user.email,
      },
    };
  }
}
