#!/bin/bash
set -e

echo "============================================"
echo "  AI Automation Shivholic - Project Setup"
echo "============================================"
echo ""

# Check for pnpm
if ! command -v pnpm &> /dev/null; then
  echo "Error: pnpm is not installed."
  echo "Install it with: npm install -g pnpm"
  exit 1
fi

echo "Using pnpm version: $(pnpm --version)"
echo ""

# Copy environment files if they don't exist
echo "Setting up environment files..."

if [ ! -f apps/web/.env ]; then
  if [ -f apps/web/.env.example ]; then
    cp apps/web/.env.example apps/web/.env
    echo "  Created apps/web/.env from .env.example"
  fi
else
  echo "  apps/web/.env already exists, skipping"
fi

if [ ! -f apps/api/.env ]; then
  if [ -f apps/api/.env.example ]; then
    cp apps/api/.env.example apps/api/.env
    echo "  Created apps/api/.env from .env.example"
  fi
else
  echo "  apps/api/.env already exists, skipping"
fi

echo ""

# Install dependencies
echo "Installing dependencies..."
pnpm install
echo ""

# Generate Prisma client if DATABASE_URL is available
if [ -f apps/api/.env ]; then
  source apps/api/.env 2>/dev/null || true
fi

if [ -n "$DATABASE_URL" ]; then
  echo "Generating Prisma client..."
  pnpm --filter @repo/api exec prisma generate --schema=../../prisma/schema.prisma 2>/dev/null || echo "  Prisma generate skipped (database may not be running)"
  echo ""
fi

# Build all packages
echo "Building packages..."
pnpm build
echo ""

echo "============================================"
echo "  Setup complete!"
echo "============================================"
echo ""
echo "Next steps:"
echo "  1. Update apps/api/.env and apps/web/.env with your credentials"
echo "  2. Start the database:"
echo "     docker compose -f docker/docker-compose.yml up postgres redis -d"
echo "  3. Run database migrations:"
echo "     pnpm --filter @repo/api exec prisma migrate dev --schema=../../prisma/schema.prisma"
echo "  4. Start development:"
echo "     pnpm dev"
echo ""
