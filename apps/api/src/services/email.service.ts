import { Resend } from "resend";
import { env } from "../config/env";
import { logger } from "../utils/logger";
import { prisma } from "../config/database";

let resend: Resend | null = null;

function getClient(): Resend {
  if (!resend) {
    if (!env.RESEND_API_KEY) {
      throw new Error(
        "RESEND_API_KEY is not configured. Set the RESEND_API_KEY environment variable to use email features."
      );
    }
    resend = new Resend(env.RESEND_API_KEY);
  }
  return resend;
}

export async function sendEmail(
  to: string,
  subject: string,
  html: string
): Promise<{ id: string } | null> {
  const client = getClient();

  try {
    const result = await client.emails.send({
      from: env.EMAIL_FROM_ADDRESS,
      to,
      subject,
      html,
    });

    return result.data ? { id: result.data.id } : null;
  } catch (err) {
    logger.error("Failed to send email", {
      error: (err as Error).message,
      to,
      subject,
    });
    return null;
  }
}

export async function sendBatchEmails(
  recipients: { to: string; subject: string; html: string }[]
): Promise<{ successful: number; failed: number }> {
  let successful = 0;
  let failed = 0;

  for (const recipient of recipients) {
    const result = await sendEmail(recipient.to, recipient.subject, recipient.html);
    if (result) {
      successful++;
    } else {
      failed++;
    }
  }

  return { successful, failed };
}

export async function trackOpen(emailLogId: string): Promise<void> {
  await prisma.emailLog.update({
    where: { id: emailLogId },
    data: { status: "opened", openedAt: new Date() },
  });
}

export async function getEmailAnalytics(campaignId: string): Promise<{
  total: number;
  sent: number;
  opened: number;
  clicked: number;
  bounced: number;
  failed: number;
}> {
  const logs = await prisma.emailLog.findMany({
    where: { campaignId },
  });

  return {
    total: logs.length,
    sent: logs.filter((l: any) => l.status === "sent" || l.status === "delivered").length,
    opened: logs.filter((l: any) => l.status === "opened").length,
    clicked: logs.filter((l: any) => l.status === "clicked").length,
    bounced: logs.filter((l: any) => l.status === "bounced").length,
    failed: logs.filter((l: any) => l.status === "failed").length,
  };
}
