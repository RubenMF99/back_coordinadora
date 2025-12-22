import { Server } from "socket.io";
import http from "http";

let io: Server;

export const initSocket = (server: http.Server) => {
  io = new Server(server, {
    cors: {
      origin: "*", 
    },
  });

  io.on("connection", (socket) => {
    console.info(`[Socket] Cliente conectado: ${socket.id}`);

    socket.on("join-user-room", (userId: number) => {
      socket.join(`user-${userId}`);
      console.debug(`[Socket] ${socket.id} unido a user-${userId}`);
    });

    socket.on("disconnect", (reason) => {
      console.info(
        `[Socket] Cliente desconectado: ${socket.id} (${reason})`
      );
    });
  });

  return io;
};

export const getIO = () => {
  if (!io) {
    throw new Error("Socket.io no inicializado");
  }
  return io;
};
