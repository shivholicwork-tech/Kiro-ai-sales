import { Router } from "express";
import type { Request, Response } from "express";
import { prisma } from "../config/database";
import { asyncHandler } from "../middleware/error-handler";
import * as whatsappService from "../services/whatsapp.service";
import { getSocketServer } from "../config/socket";

const router = Router();

// GET / - Meta webhook verification (public)
router.get(
  "/",
  asyncHandler(async (req: Request, res: Response) => {
    const mode = req.query["hub.mode"] as string;
    const token = req.query["hub.verify_token"] as string;
    const challenge = req.query["hub.challenge"] as string;

    const result = whatsappService.verifyWebhook(mode, token, challenge);

    if (result) {
      res.status(200).send(result);
    } else {
      res.status(403).json({ success: false, error: "Verification failed" });
    }
  })
);

// POST / - Incoming message handler (public)
router.post(
  "/",
  asyncHandler(async (req: Request, res: Response) => {
    const incoming = whatsappService.processIncomingMessage(req.body);

    if (incoming) {
      // Find or create conversation for this phone number
      let contact = await prisma.contact.findFirst({
        where: { phone: incoming.from },
      });

      if (contact) {
        let conversation = await prisma.conversation.findFirst({
          where: { contactId: contact.id, type: "whatsapp" },
        });

        if (!conversation) {
          conversation = await prisma.conversation.create({
            data: {
              type: "whatsapp",
              contactId: contact.id,
              workspaceId: contact.workspaceId,
            },
          });
        }

        const message = await prisma.whatsAppMessage.create({
          data: {
            conversationId: conversation.id,
            content: incoming.content,
            direction: "inbound",
            status: "delivered",
          },
        });

        const io = getSocketServer();
        if (io) {
          io.to(`workspace:${contact.workspaceId}`).emit(
            "whatsapp:message",
            message
          );
        }
      }
    }

    res.status(200).json({ success: true });
  })
);

export default router;
