// User & Team types
export type UserRole = "admin" | "member" | "viewer";

export interface User {
  id: string;
  clerkId: string;
  email: string;
  name: string | null;
  avatar: string | null;
  role: UserRole;
  createdAt: Date;
  updatedAt: Date;
}

export interface Team {
  id: string;
  name: string;
  slug: string;
  ownerId: string;
  createdAt: Date;
  updatedAt: Date;
}

export type TeamMemberRole = "owner" | "admin" | "member";

export interface TeamMember {
  id: string;
  teamId: string;
  userId: string;
  role: TeamMemberRole;
  createdAt: Date;
}

export interface Workspace {
  id: string;
  name: string;
  teamId: string;
  createdAt: Date;
  updatedAt: Date;
}

// Contact & Lead types
export interface Contact {
  id: string;
  name: string;
  email: string | null;
  phone: string | null;
  company: string | null;
  tags: string[];
  workspaceId: string;
  createdAt: Date;
  updatedAt: Date;
}

export type LeadStage =
  | "new_lead"
  | "contacted"
  | "qualified"
  | "proposal"
  | "negotiation"
  | "won"
  | "lost";

export interface Lead {
  id: string;
  title: string;
  value: number | null;
  stage: LeadStage;
  probability: number | null;
  contactId: string;
  workspaceId: string;
  createdAt: Date;
  updatedAt: Date;
}

// Conversation & Message types
export type ConversationType = "whatsapp" | "email" | "ai_chat";

export interface Conversation {
  id: string;
  type: ConversationType;
  contactId: string;
  workspaceId: string;
  createdAt: Date;
  updatedAt: Date;
}

export type MessageDirection = "inbound" | "outbound";
export type MessageStatus = "pending" | "sent" | "delivered" | "read" | "failed";

export interface Message {
  id: string;
  conversationId: string;
  content: string;
  direction: MessageDirection;
  status: MessageStatus;
  isAiGenerated: boolean;
  createdAt: Date;
}

// Email Campaign types
export type EmailCampaignStatus = "draft" | "scheduled" | "sending" | "sent" | "paused";
export type EmailLogStatus = "queued" | "sent" | "delivered" | "opened" | "clicked" | "bounced" | "failed";

export interface EmailCampaign {
  id: string;
  name: string;
  subject: string;
  body: string;
  status: EmailCampaignStatus;
  workspaceId: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface EmailLog {
  id: string;
  campaignId: string;
  contactId: string;
  status: EmailLogStatus;
  sentAt: Date | null;
  openedAt: Date | null;
  clickedAt: Date | null;
}

// Workflow types
export interface Workflow {
  id: string;
  name: string;
  description: string | null;
  trigger: Record<string, unknown>;
  steps: Record<string, unknown>[];
  isActive: boolean;
  workspaceId: string;
  createdAt: Date;
  updatedAt: Date;
}

export type WorkflowRunStatus = "running" | "completed" | "failed" | "cancelled";

export interface WorkflowRun {
  id: string;
  workflowId: string;
  status: WorkflowRunStatus;
  startedAt: Date;
  completedAt: Date | null;
  error: string | null;
}

// AI Task types
export type AITaskStatus = "pending" | "processing" | "completed" | "failed";

export interface AITask {
  id: string;
  type: string;
  prompt: string;
  response: string | null;
  status: AITaskStatus;
  workspaceId: string;
  createdAt: Date;
  updatedAt: Date;
}

// Notification types
export interface Notification {
  id: string;
  userId: string;
  type: string;
  title: string;
  message: string;
  isRead: boolean;
  actionUrl: string | null;
  createdAt: Date;
}

// Subscription types
export type SubscriptionPlan = "free" | "starter" | "pro" | "enterprise";
export type SubscriptionStatus = "active" | "past_due" | "canceled" | "trialing" | "incomplete";

export interface Subscription {
  id: string;
  teamId: string;
  plan: SubscriptionPlan;
  status: SubscriptionStatus;
  stripeSubscriptionId: string | null;
  currentPeriodStart: Date | null;
  currentPeriodEnd: Date | null;
  createdAt: Date;
  updatedAt: Date;
}

// API Response types
export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface PaginatedResponse<T = unknown> {
  success: boolean;
  data: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}
