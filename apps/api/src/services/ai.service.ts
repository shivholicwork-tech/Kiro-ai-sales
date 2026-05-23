import OpenAI from "openai";
import type { ChatCompletionMessageParam } from "openai/resources/chat/completions";
import { env } from "../config/env";

let openai: OpenAI | null = null;

function getClient(): OpenAI {
  if (!openai) {
    if (!env.OPENAI_API_KEY) {
      throw new Error(
        "OPENAI_API_KEY is not configured. Set the OPENAI_API_KEY environment variable to use AI features."
      );
    }
    openai = new OpenAI({ apiKey: env.OPENAI_API_KEY });
  }
  return openai;
}

export interface ChatCompletionOptions {
  model?: string;
  temperature?: number;
  maxTokens?: number;
}

export async function chatCompletion(
  messages: ChatCompletionMessageParam[],
  options: ChatCompletionOptions = {}
): Promise<string> {
  const client = getClient();
  const { model = "gpt-4o-mini", temperature = 0.7, maxTokens = 1000 } = options;

  const response = await client.chat.completions.create({
    model,
    messages,
    temperature,
    max_tokens: maxTokens,
  });

  return response.choices[0]?.message?.content || "";
}

export async function streamChatCompletion(
  messages: ChatCompletionMessageParam[],
  options: ChatCompletionOptions = {}
): Promise<AsyncIterable<any>> {
  const client = getClient();
  const { model = "gpt-4o-mini", temperature = 0.7, maxTokens = 1000 } = options;

  const stream = await client.chat.completions.create({
    model,
    messages,
    temperature,
    max_tokens: maxTokens,
    stream: true,
  });

  return stream;
}

export async function generateEmailContent(prompt: string): Promise<string> {
  const messages: ChatCompletionMessageParam[] = [
    {
      role: "system",
      content:
        "You are an expert email copywriter. Generate professional, engaging email content based on the given prompt. Return only the email body text.",
    },
    { role: "user", content: prompt },
  ];

  return chatCompletion(messages, { temperature: 0.8 });
}

export async function generateWhatsAppReply(
  context: string,
  message: string
): Promise<string> {
  const messages: ChatCompletionMessageParam[] = [
    {
      role: "system",
      content:
        "You are a helpful sales assistant. Generate a brief, friendly WhatsApp reply based on the conversation context. Keep it concise and natural.",
    },
    {
      role: "user",
      content: `Conversation context:\n${context}\n\nLatest message: ${message}\n\nGenerate a reply:`,
    },
  ];

  return chatCompletion(messages, { temperature: 0.7, maxTokens: 300 });
}

export async function scoreLead(leadData: {
  title: string;
  value?: number;
  company?: string;
  interactions?: number;
}): Promise<number> {
  const messages: ChatCompletionMessageParam[] = [
    {
      role: "system",
      content:
        "You are a lead scoring AI. Score the lead from 0-100 based on the provided data. Return ONLY a number.",
    },
    {
      role: "user",
      content: `Lead data: ${JSON.stringify(leadData)}`,
    },
  ];

  const result = await chatCompletion(messages, { temperature: 0.3, maxTokens: 10 });
  const score = parseInt(result.trim(), 10);
  return isNaN(score) ? 50 : Math.min(100, Math.max(0, score));
}
