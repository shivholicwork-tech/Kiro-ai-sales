# AI Automation Shivholic

An AI-powered sales automation platform that combines CRM, email marketing, WhatsApp messaging, workflow automation, and intelligent AI chat into a single unified SaaS application.

## Feature Highlights

- **AI Chat Assistant** - Intelligent conversational AI powered by OpenAI for sales assistance and automation
- **CRM & Lead Management** - Track contacts, manage leads through pipeline stages, and monitor conversions
- **Email Marketing** - Create, send, and track email campaigns with analytics
- **WhatsApp Integration** - Send and receive WhatsApp messages via the Business API
- **Workflow Automation** - Build automated workflows with triggers, conditions, and actions
- **Real-time Notifications** - Socket.io powered live notifications and updates
- **Dashboard Analytics** - Visual dashboards with charts and KPIs for sales performance
- **Authentication** - Secure authentication and user management via Clerk

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | Next.js 15 (App Router), React 19, TypeScript |
| Styling | Tailwind CSS 4, Framer Motion |
| State Management | Zustand, TanStack React Query |
| Backend | Express.js, TypeScript, Socket.io |
| Database | PostgreSQL 16, Prisma ORM |
| Cache/Queue | Redis 7, BullMQ |
| AI | OpenAI API |
| Auth | Clerk |
| Email | Resend |
| Messaging | WhatsApp Business API |
| Build | pnpm workspaces, Turborepo |
| Deployment | Docker, Vercel, Railway |

## Architecture Overview

This project uses a monorepo architecture with pnpm workspaces and Turborepo for build orchestration.

```
ai-automation-saas/
├── apps/
│   ├── web/              # Next.js 15 frontend application
│   └── api/              # Express.js backend API server
├── packages/
│   ├── ui/               # Shared React UI components
│   ├── shared/           # Shared utilities and helpers
│   └── types/            # Shared TypeScript type definitions
├── prisma/
│   └── schema.prisma     # Database schema (15 models)
├── docker/
│   ├── Dockerfile.web    # Multi-stage web production build
│   ├── Dockerfile.api    # Multi-stage API production build
│   ├── docker-compose.yml        # Development environment
│   └── docker-compose.prod.yml   # Production overrides
└── scripts/
    ├── setup.sh          # Project setup script
    └── deploy.sh         # Deployment helper script
```

## Prerequisites

- Node.js >= 22.0.0
- pnpm >= 10.x
- PostgreSQL 16
- Redis 7
- Docker and Docker Compose (optional, for containerized development)

## Quick Start

### Local Development

1. **Clone and setup:**

   ```bash
   git clone <repository-url>
   cd ai-automation-saas
   chmod +x scripts/setup.sh
   ./scripts/setup.sh
   ```

2. **Configure environment variables:**

   Edit `apps/api/.env` and `apps/web/.env` with your actual credentials.

3. **Start infrastructure:**

   ```bash
   docker compose -f docker/docker-compose.yml up postgres redis -d
   ```

4. **Start development servers:**

   ```bash
   pnpm dev
   ```

   The web app runs at http://localhost:3000 and the API at http://localhost:4000.

### Docker Development

Run the entire stack with Docker:

```bash
docker compose -f docker/docker-compose.yml up --build
```

## Environment Variables

### Frontend (apps/web/.env)

| Variable | Description | Required |
|----------|-------------|----------|
| `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` | Clerk publishable key for authentication | Yes |
| `CLERK_SECRET_KEY` | Clerk secret key for server-side auth | Yes |
| `NEXT_PUBLIC_API_URL` | Backend API URL | Yes |
| `NEXT_PUBLIC_SOCKET_URL` | WebSocket server URL | Yes |
| `NEXT_PUBLIC_APP_NAME` | Application display name | No |

### Backend (apps/api/.env)

| Variable | Description | Required |
|----------|-------------|----------|
| `DATABASE_URL` | PostgreSQL connection string | Yes |
| `REDIS_URL` | Redis connection string | Yes |
| `CLERK_SECRET_KEY` | Clerk secret key for auth verification | Yes |
| `CLERK_WEBHOOK_SECRET` | Clerk webhook signing secret | Yes |
| `OPENAI_API_KEY` | OpenAI API key for AI features | Yes |
| `RESEND_API_KEY` | Resend API key for email delivery | Yes |
| `WHATSAPP_TOKEN` | WhatsApp Business API token | Optional |
| `WHATSAPP_PHONE_NUMBER_ID` | WhatsApp phone number ID | Optional |
| `WHATSAPP_VERIFY_TOKEN` | WhatsApp webhook verification token | Optional |
| `PORT` | Server port (default: 4000) | No |
| `NODE_ENV` | Environment (development/production) | No |
| `CORS_ORIGIN` | Allowed CORS origin | Yes |

## Docker Deployment

### Development

```bash
docker compose -f docker/docker-compose.yml up --build
```

### Production

```bash
docker compose -f docker/docker-compose.yml -f docker/docker-compose.prod.yml up -d --build
```

The production compose file adds:
- Automatic restart policies
- Resource memory limits
- JSON logging with rotation
- Internal-only database and cache ports

## Production Deployment Guide

### Frontend - Vercel

1. Connect your repository to Vercel
2. Set the root directory to `apps/web`
3. Set build command: `cd ../.. && pnpm install && pnpm build --filter=@repo/web`
4. Set output directory: `.next`
5. Add all `NEXT_PUBLIC_*` and `CLERK_*` environment variables
6. Deploy

### Backend - Railway

1. Connect your repository to Railway
2. Set the root directory to the project root
3. Set build command: `pnpm install && pnpm build --filter=@repo/api`
4. Set start command: `node apps/api/dist/index.js`
5. Add a PostgreSQL plugin and Redis plugin
6. Set all required environment variables
7. Deploy

### Database - Supabase

1. Create a new Supabase project
2. Use the PostgreSQL connection string as `DATABASE_URL`
3. Run migrations: `pnpm --filter @repo/api exec prisma migrate deploy --schema=../../prisma/schema.prisma`

## API Reference

The backend API is organized into the following modules:

| Endpoint | Description |
|----------|-------------|
| `GET /api/dashboard` | Dashboard analytics and statistics |
| `POST /api/auth/webhook` | Clerk authentication webhooks |
| `GET/POST /api/contacts` | Contact management (CRUD) |
| `GET/POST /api/leads` | Lead pipeline management |
| `GET/POST /api/email` | Email campaign management |
| `POST /api/email/send` | Send email campaigns |
| `GET/POST /api/whatsapp` | WhatsApp messaging |
| `POST /api/whatsapp/webhook` | WhatsApp webhook receiver |
| `GET/POST /api/workflows` | Workflow automation (CRUD) |
| `POST /api/workflows/:id/execute` | Execute a workflow |
| `GET/POST /api/ai-chat` | AI chat conversations |
| `POST /api/ai-chat/message` | Send message to AI |
| `GET /api/notifications` | User notifications |

## Project Structure

```
├── apps/
│   ├── web/                    # Next.js frontend
│   │   ├── src/
│   │   │   ├── app/
│   │   │   │   ├── (auth)/    # Authentication pages (sign-in, sign-up)
│   │   │   │   └── (dashboard)/ # Main application pages
│   │   │   │       ├── ai-chat/      # AI chat interface
│   │   │   │       ├── crm/          # CRM and lead management
│   │   │   │       ├── email/        # Email marketing
│   │   │   │       ├── whatsapp/     # WhatsApp messaging
│   │   │   │       ├── workflows/    # Workflow builder
│   │   │   │       └── notifications/ # Notification center
│   │   │   ├── components/    # Shared React components
│   │   │   ├── hooks/         # Custom React hooks
│   │   │   ├── lib/           # Utility libraries
│   │   │   └── stores/        # Zustand state stores
│   │   └── next.config.ts     # Next.js configuration
│   └── api/                   # Express backend
│       └── src/
│           ├── routes/        # API route handlers
│           ├── services/      # Business logic services
│           ├── middleware/    # Express middleware
│           ├── queues/        # BullMQ job processors
│           └── socket/        # Socket.io event handlers
├── packages/
│   ├── ui/                    # Shared UI component library
│   ├── shared/                # Shared utility functions
│   └── types/                 # Shared TypeScript interfaces
├── prisma/
│   └── schema.prisma          # Database schema definition
├── docker/                    # Docker configuration files
└── scripts/                   # Setup and deployment scripts
```

## Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/your-feature`
3. Make your changes following the existing code style
4. Ensure `pnpm build` and `pnpm type-check` pass
5. Commit your changes: `git commit -m "feat: add your feature"`
6. Push to the branch: `git push origin feature/your-feature`
7. Open a Pull Request

### Development Guidelines

- Use TypeScript strict mode throughout
- Follow existing naming conventions and file organization
- Keep components small and focused
- Write meaningful commit messages with conventional prefixes (feat, fix, chore, docs)
- Run `pnpm lint` before committing

## License

MIT
