# Deployment Guide

## Quick Deploy to Vercel (Recommended)

### Option 1: Deploy via Vercel CLI

1. **Install Vercel CLI** (if not already installed):
   ```bash
   npm i -g vercel
   ```

2. **Login to Vercel**:
   ```bash
   vercel login
   ```

3. **Deploy**:
   ```bash
   vercel
   ```

4. **Follow the prompts**:
   - Link to existing project or create new
   - Set up environment variables (see below)

### Option 2: Deploy via Vercel Dashboard

1. **Push your code to GitHub/GitLab/Bitbucket**

2. **Go to [vercel.com](https://vercel.com)** and sign in

3. **Click "New Project"**

4. **Import your repository**

5. **Configure Project**:
   - Framework Preset: Next.js
   - Build Command: `npm run build`
   - Output Directory: `.next`
   - Install Command: `npm install`

6. **Add Environment Variables**:
   - `DATABASE_URL`: Your PostgreSQL connection string (see Database Setup below)
   - `NEXT_PUBLIC_APP_URL`: Your production URL (e.g., `https://your-app.vercel.app`)

7. **Deploy**

## Database Setup for Production

### SQLite (Development Only)
SQLite works locally but **NOT on serverless platforms** like Vercel.

### PostgreSQL (Production Required)

#### Option A: Vercel Postgres (Easiest)

1. In your Vercel project dashboard, go to **Storage**
2. Click **Create Database** → **Postgres**
3. Copy the connection string
4. Add it as `DATABASE_URL` environment variable

#### Option B: External PostgreSQL (Supabase, Neon, etc.)

1. **Create a PostgreSQL database** on:
   - [Supabase](https://supabase.com) (Free tier available)
   - [Neon](https://neon.tech) (Free tier available)
   - [Railway](https://railway.app) (Free tier available)
   - [Render](https://render.com) (Free tier available)

2. **Get connection string** (format: `postgresql://user:password@host:port/database`)

3. **Update Prisma Schema** for production:
   ```prisma
   datasource db {
     provider = "postgresql"
     url      = env("DATABASE_URL")
   }
   ```

4. **Run migrations**:
   ```bash
   npx prisma migrate deploy
   ```

5. **Seed database** (optional):
   ```bash
   npm run db:seed
   ```

## Environment Variables

Set these in your Vercel project settings:

| Variable | Description | Example |
|----------|-------------|---------|
| `DATABASE_URL` | PostgreSQL connection string | `postgresql://user:pass@host:5432/db` |
| `NEXT_PUBLIC_APP_URL` | Your production URL | `https://your-app.vercel.app` |

## Build Configuration

The project is configured with:
- ✅ Next.js 14 App Router
- ✅ Server Actions enabled
- ✅ Prisma ORM
- ✅ TypeScript
- ✅ TailwindCSS

## Post-Deployment Steps

1. **Run Database Migrations**:
   ```bash
   npx prisma migrate deploy
   ```

2. **Seed Templates** (optional):
   ```bash
   npm run db:seed
   ```

3. **Verify Deployment**:
   - Check all pages load correctly
   - Test prompt creation
   - Verify database operations

## Alternative Deployment Platforms

### Netlify

1. Connect repository to Netlify
2. Build command: `npm run build`
3. Publish directory: `.next`
4. Add environment variables
5. Use Netlify Functions for API routes

### Railway

1. Connect GitHub repository
2. Railway auto-detects Next.js
3. Add PostgreSQL service
4. Set `DATABASE_URL` environment variable
5. Deploy

### Render

1. Create new Web Service
2. Connect repository
3. Build command: `npm run build`
4. Start command: `npm start`
5. Add PostgreSQL database
6. Set environment variables

## Troubleshooting

### Build Errors

- **Prisma Client not found**: Run `npm run db:generate` in build command
- **Database connection failed**: Check `DATABASE_URL` format
- **TypeScript errors**: Run `npm run lint` locally first

### Runtime Errors

- **Database connection**: Ensure PostgreSQL is accessible
- **Environment variables**: Verify all are set in production
- **Server Actions**: Check Next.js version (14+ required)

## Production Checklist

- [ ] Database migrated to PostgreSQL
- [ ] Environment variables set
- [ ] Domain configured (optional)
- [ ] SSL certificate active (automatic on Vercel)
- [ ] Database seeded with templates
- [ ] All pages tested
- [ ] Error monitoring set up (optional)
- [ ] Analytics configured (optional)
