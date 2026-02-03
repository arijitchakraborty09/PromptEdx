# Prompt Architect - Project Structure

## Complete File Structure

```
prompt-architect/
├── app/
│   ├── actions/              # Server Actions
│   │   ├── prompts.ts        # Prompt CRUD operations
│   │   ├── templates.ts      # Template operations
│   │   └── users.ts          # User operations
│   ├── api/                  # API Routes
│   │   └── health/
│   │       └── route.ts       # Health check endpoint
│   ├── builder/              # Prompt Builder Page
│   │   └── page.tsx
│   ├── dashboard/            # Dashboard Page
│   │   └── page.tsx
│   ├── history/              # Prompt History Page
│   │   └── page.tsx
│   ├── optimizer/            # Prompt Optimizer Page
│   │   └── page.tsx
│   ├── settings/             # Settings Page
│   │   └── page.tsx
│   ├── templates/            # Templates Page
│   │   └── page.tsx
│   ├── error.tsx             # Error boundary
│   ├── globals.css           # Global styles
│   ├── layout.tsx             # Root layout
│   ├── loading.tsx            # Loading state
│   ├── not-found.tsx          # 404 page
│   └── page.tsx               # Home page
│
├── components/               # Reusable UI Components
│   ├── Alert.tsx             # Alert component
│   ├── Button.tsx            # Button component
│   ├── Card.tsx              # Card component
│   ├── CopyButton.tsx        # Copy to clipboard
│   ├── Input.tsx             # Input field
│   ├── LoadingSpinner.tsx    # Loading spinner
│   ├── MainLayout.tsx        # Main layout wrapper
│   ├── ModeSwitch.tsx        # Mode switcher
│   ├── ScoreBadge.tsx        # Score display
│   ├── Select.tsx            # Select dropdown
│   ├── Sidebar.tsx           # Navigation sidebar
│   └── Textarea.tsx          # Textarea component
│
├── features/                 # Feature-specific Components
│   ├── prompts/
│   │   ├── PromptCard.tsx    # Prompt card display
│   │   └── PromptForm.tsx   # Prompt form
│   └── templates/
│       └── TemplateCard.tsx  # Template card display
│
├── hooks/                    # Custom React Hooks
│   ├── useDebounce.ts        # Debounce hook
│   └── useLocalStorage.ts    # LocalStorage hook
│
├── lib/                      # Core Libraries
│   ├── engines/              # Business Logic Engines
│   │   ├── promptEngine.ts   # Prompt generation
│   │   ├── questionEngine.ts # Clarifying questions
│   │   ├── scoringEngine.ts  # Quality scoring
│   │   └── templateEngine.ts # Template management
│   ├── analytics.ts          # Analytics calculations
│   ├── constants.ts          # App constants
│   ├── errors.ts             # Error classes
│   ├── export.ts             # Export utilities
│   ├── logger.ts             # Logging utility
│   ├── prisma.ts             # Prisma client
│   └── utils.ts              # Utility functions
│
├── prisma/                   # Database
│   ├── schema.prisma         # Database schema
│   └── seed.ts               # Seed script
│
├── public/                   # Static assets
│   └── .gitkeep
│
├── types/                    # TypeScript Types
│   └── index.ts              # Type definitions
│
├── utils/                    # Utility Functions
│   ├── format.ts             # Formatting utilities
│   └── validation.ts         # Validation utilities
│
├── .eslintrc.json            # ESLint config
├── .gitignore                # Git ignore rules
├── middleware.ts             # Next.js middleware
├── next.config.js            # Next.js config
├── package.json              # Dependencies
├── postcss.config.js         # PostCSS config
├── PROJECT_STRUCTURE.md       # This file
├── README.md                  # Project README
├── SETUP.md                   # Setup instructions
└── tailwind.config.ts         # Tailwind config
```

## Architecture Overview

### App Router Structure
- **Pages**: All routes in `app/` directory using Next.js 14 App Router
- **Server Actions**: Database operations in `app/actions/`
- **API Routes**: REST endpoints in `app/api/`

### Component Organization
- **Components**: Reusable UI components
- **Features**: Feature-specific components organized by domain

### Business Logic
- **Engines**: Core business logic separated from UI
- **Utils**: Helper functions and utilities
- **Lib**: Core libraries and configurations

### Data Layer
- **Prisma**: ORM for database operations
- **SQLite**: Default database (can be swapped)

## Key Features

✅ **Modular Architecture**: Clean separation of concerns
✅ **Type Safety**: Full TypeScript coverage
✅ **Server Actions**: Efficient data mutations
✅ **Component Reusability**: DRY principles
✅ **Error Handling**: Comprehensive error boundaries
✅ **Loading States**: Proper loading indicators
✅ **Responsive Design**: Mobile-first approach

## Development Workflow

1. **Add Features**: Create in `features/` or `components/`
2. **Business Logic**: Add to `lib/engines/`
3. **Database**: Update `prisma/schema.prisma`
4. **Types**: Add to `types/index.ts`
5. **Utils**: Add helpers to `utils/` or `lib/`
