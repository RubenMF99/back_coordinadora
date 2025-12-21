import { getIO } from "./socket";

export function emitShippingStatusUpdated(
  userId: number,
  payload: {
    orderId: number;
    status: string;
    createdAt: Date;
  }
) {
  const io = getIO();

  io.to(`user_${userId}`).emit("shipping-status-updated", payload);
}
