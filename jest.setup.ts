import * as dotenv from 'dotenv';
import path from 'path';

// Sobrescribe las variables de entorno antes de que se cargue cualquier módulo
dotenv.config({ path: path.resolve(__dirname, 'src/config/.env.test') });

console.log('[Jest Setup] Variables de entorno de test cargadas');

process.env.DB_NAME = 'coordinadora_test';
process.env.DB_HOST = 'localhost';
process.env.DB_PORT = '5433';
process.env.DB_USER = 'postgres';
process.env.DB_PASSWORD = '1234';
process.env.JWT_SECRET = 'test_secret';

