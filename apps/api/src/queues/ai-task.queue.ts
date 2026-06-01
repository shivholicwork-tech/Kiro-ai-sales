import { Worker, Job } from "bullmq";
import { env } from "../config/env";
import { prisma } from "../config/database";
import * as aiService from "../services/ai.service";
import { createNotification } from "../services/notification.service";
import { logger } from "../utils/logger";
import type { AITaskJobData } from "../services/queue.service";

const connection = {
  host: new URL(env.REDIS_URL).hostname || "localhost",
  port: parseInt(new URL(env.REDIS_URL).port || "6379", 10),
};

export function startAITaskWorker(): Worker {
  const worker = new Worker<AITaskJobData>(
    "ai-task",
    async (job: Job<AITaskJobData>) => {
      const { taskId, type, prompt } = job.data;

      logger.info("Processing AI task", { taskId, type });

      await prisma.aITask.update({
        where: { id: taskId },
        data: { status: "processing" },
      });

      try {
        const response = await aiService.chatCompletion([
          { role: "system", content: `You are performing a ${type} task.` },
          { role: "user", content: prompt },
        ]);

        await prisma.aITask.update({
          where: { id: taskId },
          data: { status: "completed", response },
        });

        logger.info("AI task completed", { taskId });
      } catch (err) {
        await prisma.aITask.update({
          where: { id: taskId },
          data: { status: "failed", response: (err as Error).message },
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
    logger.info("AI task job completed", { jobId: job.id });
  });

  worker.on("failed", (job, err) => {
    logger.error("AI task job failed", {
      jobId: job?.id,
      error: err.message,
    });
  });

  return worker;
}
