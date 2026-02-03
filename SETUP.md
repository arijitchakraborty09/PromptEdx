# Setup Instructions

## Initial Setup

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Generate Prisma Client**
   ```bash
   npm run db:generate
   ```

3. **Initialize Database**
   ```bash
   npm run db:push
   ```

4. **Seed Templates (Optional)**
   ```bash
   npm run db:seed
   ```

5. **Start Development Server**
   ```bash
   npm run dev
   ```

## Database Management

- **View Database**: `npm run db:studio`
- **Reset Database**: Delete `prisma/dev.db` and run `npm run db:push` again
- **Seed Data**: `npm run db:seed`

## Project Structure

```
app/
  actions/          # Server actions for database operations
  builder/          # Multi-step prompt builder
  dashboard/        # Analytics and overview
  history/          # Prompt version history
  optimizer/        # Prompt optimization tool
  settings/         # User settings
  templates/        # Template library

components/         # Reusable UI components
lib/
  engines/          # Business logic engines
    - promptEngine.ts      # Prompt generation
    - scoringEngine.ts     # Quality scoring
    - templateEngine.ts    # Template management
    - questionEngine.ts    # Clarifying questions

prisma/             # Database schema and migrations
types/              # TypeScript type definitions
```

## Features Implemented

✅ Guided Prompt Builder (5-step form)
✅ Prompt Optimizer with before/after comparison
✅ Quality Scoring Engine (0-100)
✅ Template Library with search and filtering
✅ Prompt History with versioning
✅ Tool Targeting (Cursor/Replit/Lovable/Generic)
✅ Mode Switching (Beginner/Professional/Production)
✅ Copy-to-clipboard functionality
✅ Responsive design with TailwindCSS
✅ Full database integration with Prisma

## Default User

The app uses a default user for demo purposes:
- Email: `user@example.com`
- Name: `Default User`

In production, implement proper authentication.
