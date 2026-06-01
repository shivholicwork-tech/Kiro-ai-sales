import { Router } from "express";
import type { Request, Response } from "express";
import { z } from "zod";
import { prisma } from "../config/database";
import { asyncHandler } from "../middleware/error-handler";
import { validate } from "../middleware/validate";
import { success, paginated } from "../utils/api-response";
import { parsePagination } from "../utils/pagination";

const router = Router();

const createContactSchema = z.object({
  name: z.string().min(1, "Name is required"),
  email: z.string().email().optional().or(z.literal("")),
  phone: z.string().optional().or(z.literal("")),
  company: z.string().optional().or(z.literal("")),
  tags: z.array(z.string()).default([]),
  workspaceId: z.string().min(1, "Workspace ID is required"),
});

const updateContactSchema = z.object({
  name: z.string().min(1).optional(),
  email: z.string().email().optional().or(z.literal("")),
  phone: z.string().optional().or(z.literal("")),
  company: z.string().optional().or(z.literal("")),
  tags: z.array(z.string()).optional(),
});

// GET /contacts - Paginated list with search and filter
router.get(
  "/",
  asyncHandler(async (req: Request, res: Response) => {
    const { skip, take, page, limit } = parsePagination(req.query as any);
    const { search, workspaceId, tags } = req.query as {
      search?: string;
      workspaceId?: string;
      tags?: string;
    };

    const where: any = {};
    if (workspaceId) where.workspaceId = workspaceId;
    if (search) {
      where.OR = [
        { name: { contains: search, mode: "insensitive" } },
        { email: { contains: search, mode: "insensitive" } },
      ];
    }
    if (tags) {
      where.tags = { hasSome: tags.split(",") };
    }

    const [contacts, total] = await Promise.all([
      prisma.contact.findMany({ where, skip, take, orderBy: { createdAt: "desc" } }),
      prisma.contact.count({ where }),
    ]);

    res.json(paginated(contacts, total, page, limit));
  })
);

// POST /contacts - Create contact
router.post(
  "/",
  validate({ body: createContactSchema }),
  asyncHandler(async (req: Request, res: Response) => {
    const contact = await prisma.contact.create({ data: req.body });
    res.status(201).json(success(contact, "Contact created"));
  })
);

// GET /contacts/:id - Single contact with recent activity
router.get(
  "/:id",
  asyncHandler(async (req: Request, res: Response) => {
    const contact = await prisma.contact.findUnique({
      where: { id: req.params.id },
      include: {
        leads: true,
        conversations: { take: 5, orderBy: { updatedAt: "desc" } },
      },
    });

    if (!contact) {
      res.status(404).json({ success: false, error: "Contact not found" });
      return;
    }

    res.json(success(contact));
  })
);

// PATCH /contacts/:id - Update contact
router.patch(
  "/:id",
  validate({ body: updateContactSchema }),
  asyncHandler(async (req: Request, res: Response) => {
    const contact = await prisma.contact.update({
      where: { id: req.params.id },
      data: req.body,
    });

    res.json(success(contact, "Contact updated"));
  })
);

// DELETE /contacts/:id - Delete contact
router.delete(
  "/:id",
  asyncHandler(async (req: Request, res: Response) => {
    await prisma.contact.delete({ where: { id: req.params.id } });
    res.json(success(null, "Contact deleted"));
  })
);

// GET /contacts/:id/activity - Activity timeline
router.get(
  "/:id/activity",
  asyncHandler(async (req: Request, res: Response) => {
    const { id } = req.params;

    const [conversations, emailLogs, leads] = await Promise.all([
      prisma.conversation.findMany({
        where: { contactId: id },
        include: { messages: { take: 5, orderBy: { createdAt: "desc" } } },
        orderBy: { updatedAt: "desc" },
        take: 10,
      }),
      prisma.emailLog.findMany({
        where: { contactId: id },
        orderBy: { sentAt: "desc" },
        take: 10,
      }),
      prisma.lead.findMany({
        where: { contactId: id },
        orderBy: { updatedAt: "desc" },
        take: 10,
      }),
    ]);

    res.json(success({ conversations, emailLogs, leads }));
  })
);

export default router;
