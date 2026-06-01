#!/bin/bash
set -e

echo "============================================"
echo "  AI Automation Shivholic - Deployment"
echo "============================================"
echo ""

# Verify required environment variables
MISSING_VARS=0

check_var() {
  if [ -z "${!1}" ]; then
    echo "  Missing: $1"
    MISSING_VARS=1
  fi
}

echo "Checking required environment variables..."

check_var "DATABASE_URL"
check_var "CLERK_SECRET_KEY"
check_var "OPENAI_API_KEY"

if [ "$MISSING_VARS" -eq 1 ]; then
  echo ""
  echo "Error: Required environment variables are not set."
  echo "Please set them before deploying."
  exit 1
fi

echo "  All required variables are set."
echo ""

# Run build
echo "Building all packages..."
pnpm build

if [ $? -ne 0 ]; then
  echo "Error: Build failed. Fix errors before deploying."
  exit 1
fi

echo ""
echo "Build successful."
echo ""

# Run Prisma migrations if DATABASE_URL is available
if [ -n "$DATABASE_URL" ]; then
  echo "Running database migrations..."
  pnpm --filter @repo/api exec prisma migrate deploy --schema=../../prisma/schema.prisma 2>/dev/null || echo "  Migration skipped (check DATABASE_URL connectivity)"
  echo ""
fi

echo "============================================"
echo "  Deployment Checklist"
echo "============================================"
echo ""
echo "  Docker Deployment:"
echo "    docker compose -f docker/docker-compose.yml -f docker/docker-compose.prod.yml up -d"
echo ""
echo "  Vercel (Frontend):"
echo "    vercel deploy --prod"
echo ""
echo "  Railway (Backend):"
echo "    railway up"
echo ""
echo "  Make sure to set all environment variables in your deployment platform."
echo ""
