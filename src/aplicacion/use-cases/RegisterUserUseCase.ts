import bcrypt from 'bcrypt';
import { User } from '../../domain/entities/User';
import { UserRepository } from '../../domain/repositories/UserRepository';

export class RegisterUserUseCase {
  constructor(private userRepository: UserRepository) {}

  async register(data: {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    password: string;
  }): Promise<User> {

    const userExists = await this.userRepository.findByEmail(data.email);
    if (userExists) {
      throw new Error('El correo ya está registrado');
    }

    const hashedPassword = await bcrypt.hash(data.password, 10);

    const user = new User(
      null,
      data.firstName,
      data.lastName,
      data.email,
      data.phone,
      hashedPassword
    );

    return await this.userRepository.create(user);
  }
}
