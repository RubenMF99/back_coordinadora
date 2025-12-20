import app from "./infrastructure/http/server";
import { pool } from './infrastructure/database/postgres/connection';

const PORT = process.env.PORT || 4000;  

async function startServer() {
  try {
    // 🔌 Test de conexión
    await pool.query('SELECT 1');
    console.log('Base de datos conectada correctamente');

    app.listen(PORT, () => {
      console.log(`Servidor corriendo en puerto: ${PORT}`);
    });
  } catch (error) {
    console.error(' Fallo en conexion a base de datos', error);
    process.exit(1);
  }
}
startServer();
