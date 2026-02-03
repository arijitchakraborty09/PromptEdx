#!/bin/bash

# Production database setup script

echo "🗄️  Setting up production database..."

# Check if DATABASE_URL is set
if [ -z "$DATABASE_URL" ]; then
  echo "❌ Error: DATABASE_URL environment variable is not set"
  echo "Please set it with: export DATABASE_URL='your-postgres-connection-string'"
  exit 1
fi

# Update schema to use PostgreSQL
echo "📝 Updating Prisma schema for PostgreSQL..."
cp prisma/schema.production.prisma prisma/schema.prisma

# Generate Prisma Client
echo "🔧 Generating Prisma Client..."
npx prisma generate

# Run migrations
echo "🔄 Running database migrations..."
npx prisma migrate deploy

# Seed database
echo "🌱 Seeding database with templates..."
npm run db:seed

echo "✅ Production database setup complete!"
