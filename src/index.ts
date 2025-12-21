import dotenv from "dotenv";
import path from "path";

if (process.env.NODE_ENV !== "test") {
  dotenv.config({ path: path.resolve(__dirname, "./config/.env") });
}

import http from "http";
import app from "./infrastructure/http/app";
import { pool } from "./infrastructure/database/postgres/connection";
import { initSocket } from "./infrastructure/websocket/socket";


const PORT = process.env.PORT || 4000;

async function startServer() {
  try {
    // 1️⃣ Verificar conexión DB
    await pool.query("SELECT 1");
    console.log("Base de datos conectada correctamente");
    const server = http.createServer(app);

    initSocket(server);

    // 4️⃣ Levantar servidor
    server.listen(PORT, () => {
      console.log(`Servidor corriendo en puerto: ${PORT}`);
    });
  } catch (error) {
    console.error("Fallo en conexión a base de datos", error);
    process.exit(1);
  }
}

startServer();
