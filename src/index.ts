import app from "./infraestructure/http/server";
import { pool } from './infraestructure/database/postgres/connection';

const PORT = process.env.PORT || 4000;  
async function startServer() {
  try {
    // 🔌 Test de conexión
    await pool.query('SELECT 1');
    console.log('✅ Database connected');

    app.listen(PORT, () => {
      console.log(`🚀 Server running on port ${PORT}`);
    });
  } catch (error) {
    console.error('❌ Database connection failed', error);
    process.exit(1);
  }
}
startServer();
