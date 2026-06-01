import { Router } from "express";
import type { Request, Response } from "express";
import { z } from "zod";
import { prisma } from "../config/database";
import { asyncHandler } from "../middleware/error-handler";
import { validate } from "../middleware/validate";
import { success, paginated } from "../utils/api-response";
import { parsePagination } from "../utils/pagination";

const router = Router();

const leadStages = [
  "new_lead",
  "contacted",
  "qualified",
  "proposal",
  "negotiation",
  "won",
  "lost",
] as const;

const createLeadSchema = z.object({
  title: z.string().min(1, "Title is required"),
  value: z.number().positive().optional(),
  stage: z.enum(leadStages).default("new_lead"),
  probability: z.number().min(0).max(100).optional(),
  contactId: z.string().min(1, "Contact ID is required"),
  workspaceId: z.string().min(1, "Workspace ID is required"),
});

const updateLeadSchema = z.object({
  title: z.string().min(1).optional(),
  value: z.number().positive().optional(),
  probability: z.number().min(0).max(100).optional(),
});

const stageUpdateSchema = z.object({
  stage: z.enum(leadStages),
});

// GET /leads - Paginated leads with filter by stage
router.get(
  "/",
  asyncHandler(async (req: Request, res: Response) => {
    const { skip, take, page, limit } = parsePagination(req.query as any);
    const { stage, workspaceId } = req.query as {
      stage?: string;
      workspaceId?: string;
    };

    const where: any = {};
    if (workspaceId) where.workspaceId = workspaceId;
    if (stage) where.stage = stage;

    const [leads, total] = await Promise.all([
      prisma.lead.findMany({
        where,
        skip,
        take,
        include: { contact: true },
        orderBy: { createdAt: "desc" },
      }),
      prisma.lead.count({ where }),
    ]);

    res.json(paginated(leads, total, page, limit));
  })
);

// GET /leads/pipeline - Leads grouped by stage for kanban view
router.get(
  "/pipeline",
  asyncHandler(async (req: Request, res: Response) => {
    const { workspaceId } = req.query as { workspaceId?: string };
    const where: any = {};
    if (workspaceId) where.workspaceId = workspaceId;

    const leads = await prisma.lead.findMany({
      where,
      include: { contact: true },
      orderBy: { createdAt: "desc" },
    });

    const pipeline: Record<string, typeof leads> = {};
    for (const stage of leadStages) {
      pipeline[stage] = leads.filter((l: any) => l.stage === stage);
    }

    res.json(success(pipeline));
  })
);

// POST /leads - Create lead
router.post(
  "/",
  validate({ body: createLeadSchema }),
  asyncHandler(async (req: Request, res: Response) => {
    const lead = await prisma.lead.create({
      data: req.body,
      include: { contact: true },
    });

    res.status(201).json(success(lead, "Lead created"));
  })
);

// PATCH /leads/:id - Update lead
router.patch(
  "/:id",
  validate({ body: updateLeadSchema }),
  asyncHandler(async (req: Request, res: Response) => {
    const lead = await prisma.lead.update({
      where: { id: req.params.id },
      data: req.body,
      include: { contact: true },
    });

    res.json(success(lead, "Lead updated"));
  })
);

// DELETE /leads/:id - Delete lead
router.delete(
  "/:id",
  asyncHandler(async (req: Request, res: Response) => {
    await prisma.lead.delete({ where: { id: req.params.id } });
    res.json(success(null, "Lead deleted"));
  })
);

// PATCH /leads/:id/stage - Move lead to new pipeline stage
router.patch(
  "/:id/stage",
  validate({ body: stageUpdateSchema }),
  asyncHandler(async (req: Request, res: Response) => {
    const lead = await prisma.lead.update({
      where: { id: req.params.id },
      data: { stage: req.body.stage },
      include: { contact: true },
    });

    res.json(success(lead, "Lead stage updated"));
  })
);

export default router;
