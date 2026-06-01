import { z } from "zod";

export const loginSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(8, "Password must be at least 8 characters"),
});

export const contactSchema = z.object({
  name: z.string().min(1, "Name is required"),
  email: z.string().email("Invalid email address").optional().or(z.literal("")),
  phone: z.string().optional().or(z.literal("")),
  company: z.string().optional().or(z.literal("")),
  tags: z.array(z.string()).default([]),
});

export const leadSchema = z.object({
  title: z.string().min(1, "Title is required"),
  value: z.number().positive("Value must be positive").optional(),
  stage: z.enum(["new_lead", "contacted", "qualified", "proposal", "negotiation", "won", "lost"]),
  probability: z.number().min(0).max(100).optional(),
  contactId: z.string().min(1, "Contact is required"),
});

export const emailCampaignSchema = z.object({
  name: z.string().min(1, "Campaign name is required"),
  subject: z.string().min(1, "Subject is required"),
  body: z.string().min(1, "Email body is required"),
});

export const workflowSchema = z.object({
  name: z.string().min(1, "Workflow name is required"),
  description: z.string().optional(),
  trigger: z.record(z.unknown()),
  steps: z.array(z.record(z.unknown())).min(1, "At least one step is required"),
});

export type LoginInput = z.infer<typeof loginSchema>;
export type ContactInput = z.infer<typeof contactSchema>;
export type LeadInput = z.infer<typeof leadSchema>;
export type EmailCampaignInput = z.infer<typeof emailCampaignSchema>;
export type WorkflowInput = z.infer<typeof workflowSchema>;
