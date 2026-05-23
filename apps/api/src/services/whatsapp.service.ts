import { env } from "../config/env";
import { logger } from "../utils/logger";

const GRAPH_API_URL = "https://graph.facebook.com/v18.0";

async function callWhatsAppApi(
  endpoint: string,
  body: Record<string, unknown>
): Promise<any> {
  if (!env.WHATSAPP_TOKEN) {
    logger.warn("WHATSAPP_TOKEN not set, WhatsApp features will not work");
    return null;
  }

  const url = `${GRAPH_API_URL}/${env.WHATSAPP_PHONE_NUMBER_ID}/${endpoint}`;

  const response = await fetch(url, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${env.WHATSAPP_TOKEN}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(body),
  });

  if (!response.ok) {
    const error = await response.text();
    logger.error("WhatsApp API error", { endpoint, error });
    throw new Error(`WhatsApp API error: ${response.status}`);
  }

  return response.json();
}

export async function sendTextMessage(
  to: string,
  message: string
): Promise<any> {
  return callWhatsAppApi("messages", {
    messaging_product: "whatsapp",
    to,
    type: "text",
    text: { body: message },
  });
}

export async function sendTemplateMessage(
  to: string,
  template: { name: string; language: string; components?: any[] }
): Promise<any> {
  return callWhatsAppApi("messages", {
    messaging_product: "whatsapp",
    to,
    type: "template",
    template: {
      name: template.name,
      language: { code: template.language },
      components: template.components,
    },
  });
}

export function verifyWebhook(
  mode: string,
  token: string,
  challenge: string
): string | null {
  if (mode === "subscribe" && token === env.WHATSAPP_VERIFY_TOKEN) {
    return challenge;
  }
  return null;
}

export interface IncomingWhatsAppMessage {
  from: string;
  messageId: string;
  content: string;
  timestamp: string;
}

export function processIncomingMessage(
  body: any
): IncomingWhatsAppMessage | null {
  try {
    const entry = body?.entry?.[0];
    const changes = entry?.changes?.[0];
    const value = changes?.value;
    const messages = value?.messages;

    if (!messages || messages.length === 0) {
      return null;
    }

    const msg = messages[0];
    return {
      from: msg.from,
      messageId: msg.id,
      content: msg.text?.body || "",
      timestamp: msg.timestamp,
    };
  } catch (err) {
    logger.error("Failed to process incoming WhatsApp message", {
      error: (err as Error).message,
    });
    return null;
  }
}
