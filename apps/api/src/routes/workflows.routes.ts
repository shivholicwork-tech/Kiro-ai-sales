import { Router } from "express";
import type { Request, Response } from "express";
import { z } from "zod";
import { prisma } from "../config/database";
import { asyncHandler } from "../middleware/error-handler";
import { validate } from "../middleware/validate";
import { success, paginated } from "../utils/api-response";
import { parsePagination } from "../utils/pagination";
import { addWorkflowJob } from "../services/queue.service";

const router = Router();

const createWorkflowSchema = z.object({
  name: z.string().min(1, "Workflow name is required"),
  description: z.string().optional(),
  trigger: z.record(z.unknown()),
  steps: z.array(z.record(z.unknown())).min(1, "At least one step is required"),
  workspaceId: z.string().min(1, "Workspace ID is required"),
});

const updateWorkflowSchema = z.object({
  name: z.string().min(1).optional(),
  description: z.string().optional(),
  trigger: z.record(z.unknown()).optional(),
  steps: z.array(z.record(z.unknown())).optional(),
  isActive: z.boolean().optional(),
});

// GET /workflows - List workflows
router.get(
  "/",
  asyncHandler(async (req: Request, res: Response) => {
    const { skip, take, page, limit } = parsePagination(req.query as any);
    const { workspaceId } = req.query as { workspaceId?: string };

    const where: any = {};
    if (workspaceId) where.workspaceId = workspaceId;

    const [workflows, total] = await Promise.all([
      prisma.workflow.findMany({
        where,
        skip,
        take,
        orderBy: { createdAt: "desc" },
      }),
      prisma.workflow.count({ where }),
    ]);

    res.json(paginated(workflows, total, page, limit));
  })
);

// POST /workflows - Create workflow
router.post(
  "/",
  validate({ body: createWorkflowSchema }),
  asyncHandler(async (req: Request, res: Response) => {
    const workflow = await prisma.workflow.create({ data: req.body });
    res.status(201).json(success(workflow, "Workflow created"));
  })
);

// GET /workflows/:id - Workflow details
router.get(
  "/:id",
  asyncHandler(async (req: Request, res: Response) => {
    const workflow = await prisma.workflow.findUnique({
      where: { id: req.params.id },
      include: { runs: { take: 10, orderBy: { startedAt: "desc" } } },
    });

    if (!workflow) {
      res.status(404).json({ success: false, error: "Workflow not found" });
      return;
    }

    res.json(success(workflow));
  })
);

// PATCH /workflows/:id - Update workflow
router.patch(
  "/:id",
  validate({ body: updateWorkflowSchema }),
  asyncHandler(async (req: Request, res: Response) => {
    const workflow = await prisma.workflow.update({
      where: { id: req.params.id },
      data: req.body,
    });

    res.json(success(workflow, "Workflow updated"));
  })
);

// DELETE /workflows/:id - Delete workflow
router.delete(
  "/:id",
  asyncHandler(async (req: Request, res: Response) => {
    await prisma.workflow.delete({ where: { id: req.params.id } });
    res.json(success(null, "Workflow deleted"));
  })
);

// POST /workflows/:id/execute - Manually trigger workflow execution
router.post(
  "/:id/execute",
  asyncHandler(async (req: Request, res: Response) => {
    const workflow = await prisma.workflow.findUnique({
      where: { id: req.params.id },
    });

    if (!workflow) {
      res.status(404).json({ success: false, error: "Workflow not found" });
      return;
    }

    const run = await prisma.workflowRun.create({
      data: {
        workflowId: workflow.id,
        status: "running",
      },
    });

    await addWorkflowJob({
      workflowId: workflow.id,
      workflowRunId: run.id,
      steps: workflow.steps as any[],
    });

    res.json(success(run, "Workflow execution started"));
  })
);

// GET /workflows/:id/runs - List workflow run history
router.get(
  "/:id/runs",
  asyncHandler(async (req: Request, res: Response) => {
    const { skip, take, page, limit } = parsePagination(req.query as any);

    const [runs, total] = await Promise.all([
      prisma.workflowRun.findMany({
        where: { workflowId: req.params.id },
        skip,
        take,
        orderBy: { startedAt: "desc" },
      }),
      prisma.workflowRun.count({ where: { workflowId: req.params.id } }),
    ]);

    res.json(paginated(runs, total, page, limit));
  })
);

export default router;
