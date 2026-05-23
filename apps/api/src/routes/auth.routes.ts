import { Router } from "express";
import type { Request, Response } from "express";
import { prisma } from "../config/database";
import { asyncHandler } from "../middleware/error-handler";
import type { AuthenticatedRequest } from "../middleware/auth";
import { requireAuth } from "../middleware/auth";
import { success } from "../utils/api-response";
import { logger } from "../utils/logger";

const router = Router();

// POST /auth/webhook - Clerk webhook handler
router.post(
  "/webhook",
  asyncHandler(async (req: Request, res: Response) => {
    const { type, data } = req.body;

    if (type === "user.created" || type === "user.updated") {
      const { id, email_addresses, first_name, last_name, image_url } = data;
      const email = email_addresses?.[0]?.email_address;

      if (!email) {
        res.status(400).json({ success: false, error: "No email found" });
        return;
      }

      await prisma.user.upsert({
        where: { clerkId: id },
        create: {
          clerkId: id,
          email,
          name: [first_name, last_name].filter(Boolean).join(" ") || null,
          avatar: image_url || null,
        },
        update: {
          email,
          name: [first_name, last_name].filter(Boolean).join(" ") || null,
          avatar: image_url || null,
        },
      });

      logger.info("User synced from Clerk", { clerkId: id, event: type });
    }

    res.json({ success: true });
  })
);

// GET /auth/me - Return current user profile
router.get(
  "/me",
  requireAuth,
  asyncHandler(async (req: Request, res: Response) => {
    const { userId } = req as AuthenticatedRequest;

    const user = await prisma.user.findFirst({
      where: { clerkId: userId! },
      include: {
        teamMembers: {
          include: { team: { include: { workspaces: true } } },
        },
      },
    });

    if (!user) {
      res.status(404).json({ success: false, error: "User not found" });
      return;
    }

    res.json(success(user));
  })
);

export default router;
