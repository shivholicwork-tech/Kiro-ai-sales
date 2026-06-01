import { Worker, Job } from "bullmq";
import { env } from "../config/env";
import { prisma } from "../config/database";
import * as emailService from "../services/email.service";
import { logger } from "../utils/logger";
import type { EmailJobData } from "../services/queue.service";

const connection = {
  host: new URL(env.REDIS_URL).hostname || "localhost",
  port: parseInt(new URL(env.REDIS_URL).port || "6379", 10),
};

export function startEmailWorker(): Worker {
  const worker = new Worker<EmailJobData>(
    "email",
    async (job: Job<EmailJobData>) => {
      const { to, subject, html, emailLogId, campaignId } = job.data;

      logger.info("Processing email job", { emailLogId, campaignId });

      const result = await emailService.sendEmail(to, subject, html);

      if (result) {
        await prisma.emailLog.update({
          where: { id: emailLogId },
          data: { status: "sent", sentAt: new Date() },
        });
      } else {
        await prisma.emailLog.update({
          where: { id: emailLogId },
          data: { status: "failed" },
        });
        throw new Error("Failed to send email");
      }
    },
    {
      connection,
      concurrency: 5,
      limiter: { max: 10, duration: 1000 },
    }
  );

  worker.on("completed", (job) => {
    logger.info("Email job completed", { jobId: job.id });
  });

  worker.on("failed", (job, err) => {
    logger.error("Email job failed", {
      jobId: job?.id,
      error: err.message,
    });
  });

  return worker;
}
