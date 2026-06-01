import { Router } from "express";
import type { Request, Response } from "express";
import { prisma } from "../config/database";
import { asyncHandler } from "../middleware/error-handler";
import type { AuthenticatedRequest } from "../middleware/auth";
import { success } from "../utils/api-response";

const router = Router();

// GET /dashboard/stats
router.get(
  "/stats",
  asyncHandler(async (req: Request, res: Response) => {
    const { workspaceId } = req.query as { workspaceId?: string };

    const where = workspaceId ? { workspaceId } : {};

    const [totalLeads, activeConversations, emailsSent, workflowRuns] =
      await Promise.all([
        prisma.lead.count({ where }),
        prisma.conversation.count({ where }),
        prisma.emailLog.count({
          where: { status: { in: ["sent", "delivered", "opened", "clicked"] } },
        }),
        prisma.workflowRun.count(),
      ]);

    res.json(
      success({
        totalLeads,
        activeConversations,
        emailsSent,
        workflowRuns,
      })
    );
  })
);

// GET /dashboard/analytics
router.get(
  "/analytics",
  asyncHandler(async (req: Request, res: Response) => {
    const { workspaceId } = req.query as { workspaceId?: string };
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

    const where = {
      ...(workspaceId ? { workspaceId } : {}),
      createdAt: { gte: thirtyDaysAgo },
    };

    const [leads, messages] = await Promise.all([
      prisma.lead.findMany({
        where,
        select: { createdAt: true },
        orderBy: { createdAt: "asc" },
      }),
      prisma.whatsAppMessage.findMany({
        where: { createdAt: { gte: thirtyDaysAgo } },
        select: { createdAt: true },
        orderBy: { createdAt: "asc" },
      }),
    ]);

    res.json(
      success({
        leads: leads.map((l: any) => ({ date: l.createdAt })),
        messages: messages.map((m: any) => ({ date: m.createdAt })),
      })
    );
  })
);

export default router;
