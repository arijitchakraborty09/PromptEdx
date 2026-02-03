# Quick Deploy Instructions

## 🚀 Deploy to Vercel in 5 Minutes

### Step 1: Push to GitHub
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin <your-repo-url>
git push -u origin main
```

### Step 2: Deploy to Vercel

**Option A: Via Vercel Dashboard (Easiest)**
1. Go to [vercel.com](https://vercel.com) and sign in
2. Click "Add New Project"
3. Import your GitHub repository
4. Configure:
   - Framework: Next.js (auto-detected)
   - Build Command: `npm run build`
   - Install Command: `npm install`
5. Add Environment Variables:
   - `DATABASE_URL`: Get from Vercel Postgres or external provider
   - `NEXT_PUBLIC_APP_URL`: Your Vercel URL (auto-set)
6. Click "Deploy"

**Option B: Via CLI**
```bash
npm i -g vercel
vercel login
vercel
```

### Step 3: Set Up Database

**Using Vercel Postgres (Recommended):**
1. In Vercel dashboard → Your Project → Storage
2. Create Postgres database
3. Copy connection string
4. Add as `DATABASE_URL` environment variable
5. Redeploy

**Using External PostgreSQL:**
1. Create database on [Supabase](https://supabase.com) or [Neon](https://neon.tech)
2. Copy connection string
3. Add as `DATABASE_URL` in Vercel
4. Update `prisma/schema.prisma`:
   ```prisma
   datasource db {
     provider = "postgresql"
     url      = env("DATABASE_URL")
   }
   ```
5. Run migrations:
   ```bash
   npx prisma migrate deploy
   ```

### Step 4: Seed Database
```bash
npm run db:seed
```

### Step 5: Verify
- Visit your deployed URL
- Test all features
- Check database in Prisma Studio: `npx prisma studio`

## 📝 Environment Variables Needed

| Variable | Required | Description |
|----------|----------|-------------|
| `DATABASE_URL` | ✅ Yes | PostgreSQL connection string |
| `NEXT_PUBLIC_APP_URL` | ⚠️ Optional | Your production URL |

## ⚠️ Important Notes

1. **SQLite doesn't work on Vercel** - Must use PostgreSQL
2. **Update schema.prisma** before deploying if using external PostgreSQL
3. **Run migrations** after first deploy: `npx prisma migrate deploy`
4. **Seed templates** after migrations: `npm run db:seed`

## 🎉 Done!

Your app should now be live at `https://your-app.vercel.app`
