import { Router } from "express";
import type { Request, Response } from "express";
import { z } from "zod";
import { prisma } from "../config/database";
import { asyncHandler } from "../middleware/error-handler";
import { validate } from "../middleware/validate";
import { success, paginated } from "../utils/api-response";
import { parsePagination } from "../utils/pagination";
import * as whatsappService from "../services/whatsapp.service";
import * as aiService from "../services/ai.service";
import { addWhatsAppJob } from "../services/queue.service";
import { getSocketServer } from "../config/socket";

const router = Router();

const sendMessageSchema = z.object({
  conversationId: z.string().min(1),
  to: z.string().min(1),
  message: z.string().min(1),
});

const aiReplySchema = z.object({
  conversationId: z.string().min(1),
});

// GET /whatsapp/conversations - List WhatsApp conversations
router.get(
  "/conversations",
  asyncHandler(async (req: Request, res: Response) => {
    const { skip, take, page, limit } = parsePagination(req.query as any);
    const { workspaceId } = req.query as { workspaceId?: string };

    const where: any = { type: "whatsapp" };
    if (workspaceId) where.workspaceId = workspaceId;

    const [conversations, total] = await Promise.all([
      prisma.conversation.findMany({
        where,
        skip,
        take,
        include: {
          contact: true,
          messages: { take: 1, orderBy: { createdAt: "desc" } },
        },
        orderBy: { updatedAt: "desc" },
      }),
      prisma.conversation.count({ where }),
    ]);

    res.json(paginated(conversations, total, page, limit));
  })
);

// GET /whatsapp/conversations/:id/messages - Paginated messages
router.get(
  "/conversations/:id/messages",
  asyncHandler(async (req: Request, res: Response) => {
    const { skip, take, page, limit } = parsePagination(req.query as any);

    const [messages, total] = await Promise.all([
      prisma.whatsAppMessage.findMany({
        where: { conversationId: req.params.id },
        skip,
        take,
        orderBy: { createdAt: "desc" },
      }),
      prisma.whatsAppMessage.count({
        where: { conversationId: req.params.id },
      }),
    ]);

    res.json(paginated(messages, total, page, limit));
  })
);

// POST /whatsapp/send - Send WhatsApp message (enqueue via BullMQ)
router.post(
  "/send",
  validate({ body: sendMessageSchema }),
  asyncHandler(async (req: Request, res: Response) => {
    const { conversationId, to, message } = req.body;

    const msg = await prisma.whatsAppMessage.create({
      data: {
        conversationId,
        content: message,
        direction: "outbound",
        status: "pending",
      },
    });

    await addWhatsAppJob({
      conversationId,
      to,
      message,
      messageId: msg.id,
    });

    res.status(201).json(success(msg, "Message queued for sending"));
  })
);

// POST /whatsapp/ai-reply - Generate AI reply for a conversation
router.post(
  "/ai-reply",
  validate({ body: aiReplySchema }),
  asyncHandler(async (req: Request, res: Response) => {
    const { conversationId } = req.body;

    const messages = await prisma.whatsAppMessage.findMany({
      where: { conversationId },
      orderBy: { createdAt: "desc" },
      take: 10,
    });

    const context = messages
      .reverse()
      .map((m: any) => `${m.direction === "inbound" ? "Customer" : "Agent"}: ${m.content}`)
      .join("\n");

    const lastMessage = messages[messages.length - 1]?.content || "";
    const reply = await aiService.generateWhatsAppReply(context, lastMessage);

    res.json(success({ reply }));
  })
);

// GET /whatsapp/webhook - Meta webhook verification
router.get(
  "/webhook",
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

// POST /whatsapp/webhook - Incoming message handler
router.post(
  "/webhook",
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
