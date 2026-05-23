import { Router } from "express";
import type { Request, Response } from "express";
import { z } from "zod";
import { prisma } from "../config/database";
import { asyncHandler } from "../middleware/error-handler";
import { validate } from "../middleware/validate";
import { success, paginated } from "../utils/api-response";
import { parsePagination } from "../utils/pagination";
import * as aiService from "../services/ai.service";
import { addEmailJob } from "../services/queue.service";
import * as emailService from "../services/email.service";

const router = Router();

const createCampaignSchema = z.object({
  name: z.string().min(1, "Campaign name is required"),
  subject: z.string().min(1, "Subject is required"),
  body: z.string().min(1, "Body is required"),
  workspaceId: z.string().min(1, "Workspace ID is required"),
});

const composeSchema = z.object({
  prompt: z.string().min(1, "Prompt is required"),
});

// GET /email/campaigns - List email campaigns
router.get(
  "/campaigns",
  asyncHandler(async (req: Request, res: Response) => {
    const { skip, take, page, limit } = parsePagination(req.query as any);
    const { workspaceId } = req.query as { workspaceId?: string };

    const where: any = {};
    if (workspaceId) where.workspaceId = workspaceId;

    const [campaigns, total] = await Promise.all([
      prisma.emailCampaign.findMany({
        where,
        skip,
        take,
        orderBy: { createdAt: "desc" },
      }),
      prisma.emailCampaign.count({ where }),
    ]);

    res.json(paginated(campaigns, total, page, limit));
  })
);

// POST /email/campaigns - Create campaign
router.post(
  "/campaigns",
  validate({ body: createCampaignSchema }),
  asyncHandler(async (req: Request, res: Response) => {
    const campaign = await prisma.emailCampaign.create({ data: req.body });
    res.status(201).json(success(campaign, "Campaign created"));
  })
);

// GET /email/campaigns/:id - Campaign details with logs
router.get(
  "/campaigns/:id",
  asyncHandler(async (req: Request, res: Response) => {
    const campaign = await prisma.emailCampaign.findUnique({
      where: { id: req.params.id },
      include: { emailLogs: { take: 50, orderBy: { sentAt: "desc" } } },
    });

    if (!campaign) {
      res.status(404).json({ success: false, error: "Campaign not found" });
      return;
    }

    res.json(success(campaign));
  })
);

// POST /email/campaigns/:id/send - Enqueue campaign emails
router.post(
  "/campaigns/:id/send",
  asyncHandler(async (req: Request, res: Response) => {
    const campaign = await prisma.emailCampaign.findUnique({
      where: { id: req.params.id },
      include: { workspace: { include: { contacts: true } } },
    });

    if (!campaign) {
      res.status(404).json({ success: false, error: "Campaign not found" });
      return;
    }

    // Update campaign status to sending
    await prisma.emailCampaign.update({
      where: { id: campaign.id },
      data: { status: "sending" },
    });

    // Create email logs and enqueue jobs for contacts with emails
    const contactsWithEmail = campaign.workspace.contacts.filter((c: any) => c.email);

    for (const contact of contactsWithEmail) {
      const emailLog = await prisma.emailLog.create({
        data: {
          campaignId: campaign.id,
          contactId: contact.id,
          status: "queued",
        },
      });

      await addEmailJob({
        campaignId: campaign.id,
        contactId: contact.id,
        to: contact.email!,
        subject: campaign.subject,
        html: campaign.body,
        emailLogId: emailLog.id,
      });
    }

    res.json(
      success(
        { queuedCount: contactsWithEmail.length },
        "Campaign emails queued for sending"
      )
    );
  })
);

// POST /email/compose - AI-generate email content from prompt
router.post(
  "/compose",
  validate({ body: composeSchema }),
  asyncHandler(async (req: Request, res: Response) => {
    const { prompt } = req.body;
    const content = await aiService.generateEmailContent(prompt);
    res.json(success({ content }));
  })
);

// GET /email/analytics - Email performance metrics
router.get(
  "/analytics",
  asyncHandler(async (req: Request, res: Response) => {
    const { campaignId } = req.query as { campaignId?: string };

    if (campaignId) {
      const analytics = await emailService.getEmailAnalytics(campaignId);
      res.json(success(analytics));
      return;
    }

    // General analytics across all campaigns
    const [total, sent, opened, clicked, bounced, failed] = await Promise.all([
      prisma.emailLog.count(),
      prisma.emailLog.count({ where: { status: { in: ["sent", "delivered"] } } }),
      prisma.emailLog.count({ where: { status: "opened" } }),
      prisma.emailLog.count({ where: { status: "clicked" } }),
      prisma.emailLog.count({ where: { status: "bounced" } }),
      prisma.emailLog.count({ where: { status: "failed" } }),
    ]);

    res.json(success({ total, sent, opened, clicked, bounced, failed }));
  })
);

export default router;
