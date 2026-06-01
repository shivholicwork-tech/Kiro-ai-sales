import { Queue } from "bullmq";
import { env } from "../config/env";
import { logger } from "../utils/logger";

const connection = {
  host: new URL(env.REDIS_URL).hostname || "localhost",
  port: parseInt(new URL(env.REDIS_URL).port || "6379", 10),
};

export const emailQueue = new Queue("email", { connection });
export const whatsappQueue = new Queue("whatsapp", { connection });
export const workflowQueue = new Queue("workflow", { connection });
export const aiTaskQueue = new Queue("ai-task", { connection });

export interface EmailJobData {
  campaignId: string;
  contactId: string;
  to: string;
  subject: string;
  html: string;
  emailLogId: string;
}

export interface WhatsAppJobData {
  conversationId: string;
  to: string;
  message: string;
  messageId: string;
}

export interface WorkflowJobData {
  workflowId: string;
  workflowRunId: string;
  steps: any[];
}

export interface AITaskJobData {
  taskId: string;
  type: string;
  prompt: string;
  workspaceId: string;
}

export async function addEmailJob(data: EmailJobData): Promise<void> {
  await emailQueue.add("send-email", data, {
    attempts: 3,
    backoff: { type: "exponential", delay: 2000 },
  });
  logger.info("Email job added to queue", { campaignId: data.campaignId });
}

export async function addWhatsAppJob(data: WhatsAppJobData): Promise<void> {
  await whatsappQueue.add("send-whatsapp", data, {
    attempts: 3,
    backoff: { type: "exponential", delay: 2000 },
  });
  logger.info("WhatsApp job added to queue", { conversationId: data.conversationId });
}

export async function addWorkflowJob(data: WorkflowJobData): Promise<void> {
  await workflowQueue.add("execute-workflow", data, {
    attempts: 2,
    backoff: { type: "exponential", delay: 5000 },
  });
  logger.info("Workflow job added to queue", { workflowId: data.workflowId });
}

export async function addAITaskJob(data: AITaskJobData): Promise<void> {
  await aiTaskQueue.add("process-ai-task", data, {
    attempts: 2,
    backoff: { type: "exponential", delay: 3000 },
  });
  logger.info("AI task job added to queue", { taskId: data.taskId });
}

export async function closeQueues(): Promise<void> {
  await Promise.all([
    emailQueue.close(),
    whatsappQueue.close(),
    workflowQueue.close(),
    aiTaskQueue.close(),
  ]);
}
