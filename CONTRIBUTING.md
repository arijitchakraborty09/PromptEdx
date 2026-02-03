# Contributing to Prompt Architect

Thank you for your interest in contributing to Prompt Architect!

## Development Setup

1. Fork the repository
2. Clone your fork: `git clone https://github.com/your-username/prompt-architect.git`
3. Install dependencies: `npm install`
4. Set up the database: `npm run db:push`
5. Seed the database: `npm run db:seed`
6. Start development server: `npm run dev`

## Code Style

- Use TypeScript for all new code
- Follow the existing code style and patterns
- Use meaningful variable and function names
- Add comments for complex logic
- Keep functions small and focused

## Project Structure

- `app/` - Next.js App Router pages and routes
- `components/` - Reusable UI components
- `features/` - Feature-specific components
- `lib/` - Core libraries and business logic
- `hooks/` - Custom React hooks
- `utils/` - Utility functions
- `types/` - TypeScript type definitions

## Making Changes

1. Create a new branch: `git checkout -b feature/your-feature-name`
2. Make your changes
3. Test thoroughly
4. Commit with clear messages
5. Push to your fork
6. Create a pull request

## Testing

- Test all new features manually
- Ensure no linting errors: `npm run lint`
- Test in different browsers if UI changes are made

## Pull Request Guidelines

- Provide a clear description of changes
- Reference any related issues
- Ensure all tests pass
- Update documentation if needed

## Questions?

Open an issue for questions or discussions.
