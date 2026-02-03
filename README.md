# Prompt Architect

A production-grade SaaS web application for transforming messy user ideas into structured, high-performance prompts optimized for AI coding tools like Cursor, Replit, and Lovable.

## Features

- **Guided Prompt Builder**: Multi-step form that transforms ideas into structured prompts
- **Prompt Optimizer**: Automatically improves and refines prompts
- **Quality Scoring**: 0-100 scoring system with detailed feedback
- **Template Library**: Pre-built templates for common use cases
- **Prompt History**: Version control and history tracking
- **Tool Targeting**: Optimized for Cursor, Replit, Lovable, or Generic
- **Mode Switching**: Beginner, Professional, or Production modes

## Tech Stack

- Next.js 14 (App Router)
- TypeScript
- TailwindCSS
- Prisma ORM
- SQLite

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Set up the database:
```bash
npx prisma generate
npx prisma db push
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
app/
  ├── actions/          # Server actions
  ├── builder/          # Prompt builder page
  ├── dashboard/        # Dashboard page
  ├── history/          # Prompt history page
  ├── optimizer/       # Prompt optimizer page
  ├── settings/         # Settings page
  ├── templates/        # Templates page
components/             # Reusable UI components
lib/
  ├── engines/          # Business logic engines
  └── prisma.ts         # Prisma client
prisma/                 # Database schema
types/                  # TypeScript types
```

## Database Schema

- **User**: User accounts
- **Prompt**: Saved prompts with metadata
- **PromptVersion**: Version history for prompts
- **Template**: Pre-built prompt templates

## Deployment

### Quick Deploy to Vercel

1. **Push to GitHub**:
   ```bash
   git add .
   git commit -m "Initial commit"
   git remote add origin <your-repo-url>
   git push -u origin main
   ```

2. **Deploy to Vercel**:
   - Go to [vercel.com](https://vercel.com)
   - Import your repository
   - Add environment variables (see `DEPLOYMENT.md`)
   - Deploy!

3. **Set up PostgreSQL Database**:
   - Use Vercel Postgres (recommended) or external provider
   - Update `DATABASE_URL` environment variable
   - Run migrations: `npx prisma migrate deploy`

See `DEPLOY_QUICK.md` for detailed deployment instructions.

## License

MIT
