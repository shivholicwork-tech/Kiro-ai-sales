import { Router } from "express";
import type { Request, Response } from "express";
import { prisma } from "../config/database";
import { asyncHandler } from "../middleware/error-handler";
import type { AuthenticatedRequest } from "../middleware/auth";
import { success, paginated } from "../utils/api-response";
import { parsePagination } from "../utils/pagination";
import * as notificationService from "../services/notification.service";

const router = Router();

// GET /notifications - Paginated notifications for user
router.get(
  "/",
  asyncHandler(async (req: Request, res: Response) => {
    const { userId } = req as AuthenticatedRequest;
    const { skip, take, page, limit } = parsePagination(req.query as any);
    const { unreadOnly } = req.query as { unreadOnly?: string };

    const where: any = { userId };
    if (unreadOnly === "true") where.isRead = false;

    const [notifications, total] = await Promise.all([
      prisma.notification.findMany({
        where,
        skip,
        take,
        orderBy: { createdAt: "desc" },
      }),
      prisma.notification.count({ where }),
    ]);

    res.json(paginated(notifications, total, page, limit));
  })
);

// PATCH /notifications/:id/read - Mark single notification as read
router.patch(
  "/:id/read",
  asyncHandler(async (req: Request, res: Response) => {
    await notificationService.markAsRead(req.params.id as string);
    res.json(success(null, "Notification marked as read"));
  })
);

// POST /notifications/read-all - Mark all as read
router.post(
  "/read-all",
  asyncHandler(async (req: Request, res: Response) => {
    const { userId } = req as AuthenticatedRequest;
    await notificationService.markAllAsRead(userId!);
    res.json(success(null, "All notifications marked as read"));
  })
);

// GET /notifications/unread-count - Return unread count
router.get(
  "/unread-count",
  asyncHandler(async (req: Request, res: Response) => {
    const { userId } = req as AuthenticatedRequest;
    const count = await notificationService.getUnreadCount(userId!);
    res.json(success({ count }));
  })
);

export default router;
