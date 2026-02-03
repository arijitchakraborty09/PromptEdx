#!/bin/bash

# Deployment script for Prompt Architect

echo "🚀 Starting deployment process..."

# Check if .env exists
if [ ! -f .env ]; then
  echo "⚠️  .env file not found. Creating from .env.example..."
  if [ -f .env.example ]; then
    cp .env.example .env
  fi
fi

# Install dependencies
echo "📦 Installing dependencies..."
npm install

# Generate Prisma Client
echo "🔧 Generating Prisma Client..."
npm run db:generate

# Build the project
echo "🏗️  Building project..."
npm run build

echo "✅ Build complete! Ready for deployment."
echo ""
echo "Next steps:"
echo "1. Push to GitHub: git push origin main"
echo "2. Deploy to Vercel: vercel"
echo "3. Or use Vercel dashboard to import from GitHub"
