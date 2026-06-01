import express from "express";
import { createServer } from "http";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import { clerkMiddleware } from "@clerk/express";

import { env } from "./config/env";
import { createSocketServer } from "./config/socket";
import { disconnectDatabase } from "./config/database";
import { disconnectRedis } from "./config/redis";
import { closeQueues } from "./services/queue.service";
import { globalErrorHandler } from "./middleware/error-handler";
import { requireAuth } from "./middleware/auth";
import { logger } from "./utils/logger";

// Route imports
import authRoutes from "./routes/auth.routes";
import dashboardRoutes from "./routes/dashboard.routes";
import contactsRoutes from "./routes/contacts.routes";
import leadsRoutes from "./routes/leads.routes";
import whatsappRoutes from "./routes/whatsapp.routes";
import whatsappWebhookRoutes from "./routes/whatsapp-webhook.routes";
import emailRoutes from "./routes/email.routes";
import aiChatRoutes from "./routes/ai-chat.routes";
import workflowsRoutes from "./routes/workflows.routes";
import notificationsRoutes from "./routes/notifications.routes";

// Queue worker imports
import { startEmailWorker } from "./queues/email.queue";
import { startWhatsAppWorker } from "./queues/whatsapp.queue";
import { startWorkflowWorker } from "./queues/workflow.queue";
import { startAITaskWorker } from "./queues/ai-task.queue";

const app = express();
const httpServer = createServer(app);
const port = env.PORT || "4000";

// Initialize Socket.io
createSocketServer(httpServer);

// Global middleware
app.use(helmet());
app.use(cors({ origin: env.CORS_ORIGIN, credentials: true }));
app.use(morgan("dev"));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(clerkMiddleware());

// Health check
app.get("/health", (_req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

// Public routes (no auth required)
app.use("/api/auth", authRoutes);
app.use("/api/whatsapp/webhook", whatsappWebhookRoutes);

// Protected routes (auth required)
app.use("/api/dashboard", requireAuth, dashboardRoutes);
app.use("/api/contacts", requireAuth, contactsRoutes);
app.use("/api/leads", requireAuth, leadsRoutes);
app.use("/api/whatsapp", requireAuth, whatsappRoutes);
app.use("/api/email", requireAuth, emailRoutes);
app.use("/api/ai", requireAuth, aiChatRoutes);
app.use("/api/workflows", requireAuth, workflowsRoutes);
app.use("/api/notifications", requireAuth, notificationsRoutes);

// Global error handler
app.use(globalErrorHandler);

// Initialize queue workers
const workers = [
  startEmailWorker(),
  startWhatsAppWorker(),
  startWorkflowWorker(),
  startAITaskWorker(),
];

// Start server
httpServer.listen(parseInt(port, 10), () => {
  logger.info(`API server running on port ${port}`);
});

// Graceful shutdown
async function shutdown(signal: string): Promise<void> {
  logger.info(`${signal} received, shutting down gracefully`);

  httpServer.close();

  for (const worker of workers) {
    await worker.close();
  }

  await closeQueues();
  await disconnectRedis();
  await disconnectDatabase();

  logger.info("Server shut down complete");
  process.exit(0);
}

process.on("SIGTERM", () => shutdown("SIGTERM"));
process.on("SIGINT", () => shutdown("SIGINT"));

export default app;
