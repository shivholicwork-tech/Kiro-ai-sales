export const API_ROUTES = {
  AUTH: {
    WEBHOOK: "/api/webhooks/clerk",
  },
  CONTACTS: {
    LIST: "/api/contacts",
    CREATE: "/api/contacts",
    GET: (id: string) => `/api/contacts/${id}`,
    UPDATE: (id: string) => `/api/contacts/${id}`,
    DELETE: (id: string) => `/api/contacts/${id}`,
  },
  LEADS: {
    LIST: "/api/leads",
    CREATE: "/api/leads",
    GET: (id: string) => `/api/leads/${id}`,
    UPDATE: (id: string) => `/api/leads/${id}`,
    DELETE: (id: string) => `/api/leads/${id}`,
  },
  CONVERSATIONS: {
    LIST: "/api/conversations",
    GET: (id: string) => `/api/conversations/${id}`,
    MESSAGES: (id: string) => `/api/conversations/${id}/messages`,
  },
  CAMPAIGNS: {
    LIST: "/api/campaigns",
    CREATE: "/api/campaigns",
    GET: (id: string) => `/api/campaigns/${id}`,
    SEND: (id: string) => `/api/campaigns/${id}/send`,
  },
  WORKFLOWS: {
    LIST: "/api/workflows",
    CREATE: "/api/workflows",
    GET: (id: string) => `/api/workflows/${id}`,
    TOGGLE: (id: string) => `/api/workflows/${id}/toggle`,
  },
  AI: {
    GENERATE: "/api/ai/generate",
    TASKS: "/api/ai/tasks",
  },
} as const;

export const APP_ROUTES = {
  HOME: "/",
  SIGN_IN: "/sign-in",
  SIGN_UP: "/sign-up",
  DASHBOARD: "/dashboard",
  CONTACTS: "/dashboard/contacts",
  LEADS: "/dashboard/leads",
  CONVERSATIONS: "/dashboard/conversations",
  CAMPAIGNS: "/dashboard/campaigns",
  WORKFLOWS: "/dashboard/workflows",
  AI_ASSISTANT: "/dashboard/ai",
  SETTINGS: "/dashboard/settings",
} as const;

export const LEAD_STAGES = [
  { value: "new_lead", label: "New", color: "bg-blue-500" },
  { value: "contacted", label: "Contacted", color: "bg-yellow-500" },
  { value: "qualified", label: "Qualified", color: "bg-purple-500" },
  { value: "proposal", label: "Proposal", color: "bg-orange-500" },
  { value: "negotiation", label: "Negotiation", color: "bg-pink-500" },
  { value: "won", label: "Won", color: "bg-green-500" },
  { value: "lost", label: "Lost", color: "bg-red-500" },
] as const;

export const PLAN_LIMITS = {
  free: {
    contacts: 100,
    campaigns: 3,
    workflows: 2,
    aiTasksPerMonth: 50,
    teamMembers: 2,
  },
  starter: {
    contacts: 1000,
    campaigns: 20,
    workflows: 10,
    aiTasksPerMonth: 500,
    teamMembers: 5,
  },
  pro: {
    contacts: 10000,
    campaigns: 100,
    workflows: 50,
    aiTasksPerMonth: 5000,
    teamMembers: 20,
  },
  enterprise: {
    contacts: -1,
    campaigns: -1,
    workflows: -1,
    aiTasksPerMonth: -1,
    teamMembers: -1,
  },
} as const;
