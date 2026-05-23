#!/bin/bash
set -e

echo "Setting up AI Automation SaaS..."

# Install dependencies
echo "Installing dependencies..."
pnpm install

# Copy environment files
if [ ! -f .env ]; then
  echo "Creating .env from .env.example..."
  cp .env.example .env
fi

# Build all packages
echo "Building packages..."
pnpm build

echo "Setup complete!"
echo ""
echo "Next steps:"
echo "  1. Update .env with your actual credentials"
echo "  2. Start the database: docker compose -f docker/docker-compose.yml up postgres redis -d"
echo "  3. Run migrations: npx prisma migrate dev"
echo "  4. Start development: pnpm dev"
