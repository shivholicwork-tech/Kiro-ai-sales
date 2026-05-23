import { Server as HttpServer } from "http";
import { Server as SocketServer } from "socket.io";
import { env } from "./env";
import { logger } from "../utils/logger";

let io: SocketServer | null = null;

export function createSocketServer(httpServer: HttpServer): SocketServer {
  io = new SocketServer(httpServer, {
    cors: {
      origin: env.CORS_ORIGIN,
      methods: ["GET", "POST"],
      credentials: true,
    },
  });

  io.use((socket, next) => {
    const userId = socket.handshake.auth.userId;
    const workspaceId = socket.handshake.auth.workspaceId;

    if (!userId) {
      return next(new Error("Authentication required"));
    }

    (socket as any).userId = userId;
    (socket as any).workspaceId = workspaceId;
    next();
  });

  io.on("connection", (socket) => {
    const userId = (socket as any).userId as string;
    const workspaceId = (socket as any).workspaceId as string;

    logger.info("Socket connected", { userId, workspaceId });

    // Join user-specific room
    socket.join(`user:${userId}`);

    // Join workspace room if provided
    if (workspaceId) {
      socket.join(`workspace:${workspaceId}`);
    }

    socket.on("disconnect", () => {
      logger.info("Socket disconnected", { userId });
    });
  });

  return io;
}

export function getSocketServer(): SocketServer | null {
  return io;
}
