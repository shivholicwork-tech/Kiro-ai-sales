import { Worker, Job } from "bullmq";
import { env } from "../config/env";
import { prisma } from "../config/database";
import { logger } from "../utils/logger";
import { getSocketServer } from "../config/socket";
import type { WorkflowJobData } from "../services/queue.service";

const connection = {
  host: new URL(env.REDIS_URL).hostname || "localhost",
  port: parseInt(new URL(env.REDIS_URL).port || "6379", 10),
};

async function executeStep(step: any): Promise<void> {
  const { type, config } = step;

  switch (type) {
    case "delay":
      const ms = (config?.seconds || 0) * 1000;
      await new Promise((resolve) => setTimeout(resolve, ms));
      break;
    case "send_email":
      logger.info("Workflow step: send_email", { config });
      break;
    case "send_whatsapp":
      logger.info("Workflow step: send_whatsapp", { config });
      break;
    case "ai_task":
      logger.info("Workflow step: ai_task", { config });
      break;
    default:
      logger.warn("Unknown workflow step type", { type });
  }
}

export function startWorkflowWorker(): Worker {
  const worker = new Worker<WorkflowJobData>(
    "workflow",
    async (job: Job<WorkflowJobData>) => {
      const { workflowId, workflowRunId, steps } = job.data;

      logger.info("Processing workflow job", { workflowId, workflowRunId });

      try {
        for (const step of steps) {
          await executeStep(step);
        }

        await prisma.workflowRun.update({
          where: { id: workflowRunId },
          data: { status: "completed", completedAt: new Date() },
        });

        const io = getSocketServer();
        if (io) {
          io.emit("workflow:completed", { workflowId, workflowRunId });
        }
      } catch (err) {
        await prisma.workflowRun.update({
          where: { id: workflowRunId },
          data: {
            status: "failed",
            completedAt: new Date(),
            error: (err as Error).message,
          },
        });
        throw err;
      }
    },
    {
      connection,
      concurrency: 2,
    }
  );

  worker.on("completed", (job) => {
    logger.info("Workflow job completed", { jobId: job.id });
  });

  worker.on("failed", (job, err) => {
    logger.error("Workflow job failed", {
      jobId: job?.id,
      error: err.message,
    });
  });

  return worker;
}
