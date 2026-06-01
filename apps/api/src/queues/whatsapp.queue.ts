import { Worker, Job } from "bullmq";
import { env } from "../config/env";
import { prisma } from "../config/database";
import * as whatsappService from "../services/whatsapp.service";
import { logger } from "../utils/logger";
import type { WhatsAppJobData } from "../services/queue.service";

const connection = {
  host: new URL(env.REDIS_URL).hostname || "localhost",
  port: parseInt(new URL(env.REDIS_URL).port || "6379", 10),
};

export function startWhatsAppWorker(): Worker {
  const worker = new Worker<WhatsAppJobData>(
    "whatsapp",
    async (job: Job<WhatsAppJobData>) => {
      const { to, message, messageId } = job.data;

      logger.info("Processing WhatsApp job", { messageId });

      try {
        await whatsappService.sendTextMessage(to, message);

        await prisma.whatsAppMessage.update({
          where: { id: messageId },
          data: { status: "sent" },
        });
      } catch (err) {
        await prisma.whatsAppMessage.update({
          where: { id: messageId },
          data: { status: "failed" },
        });
        throw err;
      }
    },
    {
      connection,
      concurrency: 3,
    }
  );

  worker.on("completed", (job) => {
    logger.info("WhatsApp job completed", { jobId: job.id });
  });

  worker.on("failed", (job, err) => {
    logger.error("WhatsApp job failed", {
      jobId: job?.id,
      error: err.message,
    });
  });

  return worker;
}
