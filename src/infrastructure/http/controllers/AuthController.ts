import { Request, Response } from 'express';
import { PostgresUserRepository } from '../../database/postgres/repositories/UserRepositoryPG';
import { RegisterUserUseCase } from '../../../aplicacion/use-cases/RegisterUserUseCase';
import { LoginUserUseCase } from '../../../aplicacion/use-cases/LoginUserUseCase';

export class AuthController {

  static async register(req: Request, res: Response) {
    try {
      const { firstName, lastName, email, phone, password } = req.body;

      const userRepository = new PostgresUserRepository();
      const useCase = new RegisterUserUseCase(userRepository);

      const user = await useCase.register({
        firstName,
        lastName,
        email,
        phone,
        password,
      });

      return res.status(201).json({
        message: 'Usuario registrado',
        user: {
          id: user.id,
          email: user.email,
        },
      });
    } catch (error: any) {
      return res.status(400).json({ message: error.message });
    }
  }

  static async login(req: Request, res: Response) {
    try {
      const { email, password } = req.body;

      const userRepository = new PostgresUserRepository();
      const useCase = new LoginUserUseCase(userRepository);

      const result = await useCase.authenticate(email, password);

      return res.status(200).json(result);
    } catch (error: any) {
      return res.status(401).json({ message: error.message });
    }
  }
}
