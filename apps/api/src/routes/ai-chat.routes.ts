import { Router } from "express";
import type { Request, Response } from "express";
import { z } from "zod";
import { prisma } from "../config/database";
import { asyncHandler } from "../middleware/error-handler";
import { validate } from "../middleware/validate";
import { success, paginated } from "../utils/api-response";
import { parsePagination } from "../utils/pagination";
import * as aiService from "../services/ai.service";
import type { ChatCompletionMessageParam } from "openai/resources/chat/completions";

const router = Router();

const createConversationSchema = z.object({
  workspaceId: z.string().min(1, "Workspace ID is required"),
  contactId: z.string().min(1, "Contact ID is required"),
});

const chatSchema = z.object({
  conversationId: z.string().min(1),
  message: z.string().min(1),
});

// GET /ai/conversations - List AI chat conversations
router.get(
  "/conversations",
  asyncHandler(async (req: Request, res: Response) => {
    const { skip, take, page, limit } = parsePagination(req.query as any);
    const { workspaceId } = req.query as { workspaceId?: string };

    const where: any = { type: "ai_chat" };
    if (workspaceId) where.workspaceId = workspaceId;

    const [conversations, total] = await Promise.all([
      prisma.conversation.findMany({
        where,
        skip,
        take,
        include: { contact: true },
        orderBy: { updatedAt: "desc" },
      }),
      prisma.conversation.count({ where }),
    ]);

    res.json(paginated(conversations, total, page, limit));
  })
);

// POST /ai/conversations - Create new conversation
router.post(
  "/conversations",
  validate({ body: createConversationSchema }),
  asyncHandler(async (req: Request, res: Response) => {
    const conversation = await prisma.conversation.create({
      data: {
        type: "ai_chat",
        contactId: req.body.contactId,
        workspaceId: req.body.workspaceId,
      },
      include: { contact: true },
    });

    res.status(201).json(success(conversation, "Conversation created"));
  })
);

// GET /ai/conversations/:id/messages - Get messages for conversation
router.get(
  "/conversations/:id/messages",
  asyncHandler(async (req: Request, res: Response) => {
    const { skip, take, page, limit } = parsePagination(req.query as any);

    const [messages, total] = await Promise.all([
      prisma.whatsAppMessage.findMany({
        where: { conversationId: req.params.id },
        skip,
        take,
        orderBy: { createdAt: "asc" },
      }),
      prisma.whatsAppMessage.count({
        where: { conversationId: req.params.id },
      }),
    ]);

    res.json(paginated(messages, total, page, limit));
  })
);

// POST /ai/chat - Streaming AI chat endpoint (SSE)
router.post(
  "/chat",
  validate({ body: chatSchema }),
  asyncHandler(async (req: Request, res: Response) => {
    const { conversationId, message } = req.body;

    // Store user message
    await prisma.whatsAppMessage.create({
      data: {
        conversationId,
        content: message,
        direction: "inbound",
        status: "delivered",
      },
    });

    // Get conversation history for context
    const history = await prisma.whatsAppMessage.findMany({
      where: { conversationId },
      orderBy: { createdAt: "asc" },
      take: 20,
    });

    const messages: ChatCompletionMessageParam[] = [
      {
        role: "system",
        content:
          "You are a helpful AI sales assistant. Help the user with their sales tasks, lead management, and customer communications.",
      },
      ...history.map((m: any) => ({
        role: (m.direction === "inbound" ? "user" : "assistant") as "user" | "assistant",
        content: m.content,
      })),
    ];

    // Set SSE headers
    res.setHeader("Content-Type", "text/event-stream");
    res.setHeader("Cache-Control", "no-cache");
    res.setHeader("Connection", "keep-alive");

    let fullResponse = "";

    try {
      const stream = await aiService.streamChatCompletion(messages);

      for await (const chunk of stream) {
        const content = chunk.choices?.[0]?.delta?.content || "";
        if (content) {
          fullResponse += content;
          res.write(`data: ${JSON.stringify({ content })}\n\n`);
        }
      }

      // Store assistant response
      await prisma.whatsAppMessage.create({
        data: {
          conversationId,
          content: fullResponse,
          direction: "outbound",
          status: "delivered",
          isAiGenerated: true,
        },
      });

      res.write(`data: ${JSON.stringify({ done: true })}\n\n`);
      res.end();
    } catch (err) {
      res.write(
        `data: ${JSON.stringify({ error: (err as Error).message })}\n\n`
      );
      res.end();
    }
  })
);

// DELETE /ai/conversations/:id - Delete conversation
router.delete(
  "/conversations/:id",
  asyncHandler(async (req: Request, res: Response) => {
    await prisma.conversation.delete({ where: { id: req.params.id } });
    res.json(success(null, "Conversation deleted"));
  })
);

export default router;
