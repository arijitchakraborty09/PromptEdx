import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  const templates = [
    {
      name: 'Full-Stack Web App',
      description: 'Complete web application with frontend and backend',
      category: 'web',
      toolTarget: 'generic',
      content: `Build a full-stack web application with the following specifications:

## Project Overview
[Describe your project goal and purpose]

## Technical Stack
- Frontend: [React/Vue/Angular/etc.]
- Backend: [Node.js/Python/Go/etc.]
- Database: [PostgreSQL/MySQL/MongoDB/etc.]
- Authentication: [OAuth/JWT/etc.]

## Core Features
- Feature 1: [Description]
- Feature 2: [Description]
- Feature 3: [Description]

## Requirements
- Responsive design
- Error handling
- Input validation
- Security best practices

## Deliverables
- Working application
- Clean, documented code
- Deployment instructions`,
      isPublic: true,
      usageCount: 0,
    },
    {
      name: 'Cursor AI Project',
      description: 'Optimized for Cursor AI development',
      category: 'ai',
      toolTarget: 'cursor',
      content: `# Project Name

## Objective
[Clear project goal]

## Tech Stack
- Framework: [Next.js/React/etc.]
- Language: [TypeScript/JavaScript/etc.]
- Database: [Specify]
- Styling: [TailwindCSS/etc.]

## Features
1. [Feature with specific implementation details]
2. [Feature with specific implementation details]
3. [Feature with specific implementation details]

## Architecture
- Folder structure: [Describe]
- Component pattern: [Describe]
- State management: [Describe]

## Implementation Details
- Use modern React patterns
- TypeScript strict mode
- Proper error boundaries
- Optimized performance

[Generated for Cursor AI]`,
      isPublic: true,
      usageCount: 0,
    },
    {
      name: 'Replit Project',
      description: 'Optimized for Replit environment',
      category: 'web',
      toolTarget: 'replit',
      content: `# Replit Project

## Project Description
[What you're building]

## Replit Setup
- Language: [Python/Node.js/etc.]
- Packages: [List required packages]
- Environment: Replit

## Features
- [Feature 1]
- [Feature 2]
- [Feature 3]

## Requirements
- Works in Replit environment
- Uses Replit database if needed
- Proper error handling
- User-friendly interface

[Optimized for Replit]`,
      isPublic: true,
      usageCount: 0,
    },
    {
      name: 'Lovable Project',
      description: 'Optimized for Lovable.dev',
      category: 'web',
      toolTarget: 'lovable',
      content: `# Lovable Project

## Project Goal
[Your project objective]

## Stack
- Framework: [React/Next.js]
- Styling: TailwindCSS
- Components: Lovable component library

## Features
- [Feature using Lovable patterns]
- [Feature using Lovable patterns]
- [Feature using Lovable patterns]

## Design
- Modern, clean UI
- Responsive layout
- Accessible components

## Implementation
- Use Lovable component patterns
- Follow Lovable best practices
- Optimize for Lovable deployment

[Generated for Lovable]`,
      isPublic: true,
      usageCount: 0,
    },
    {
      name: 'API Backend',
      description: 'RESTful API backend service',
      category: 'backend',
      toolTarget: 'generic',
      content: `# API Backend Service

## Purpose
[What the API does]

## Tech Stack
- Framework: [Express/FastAPI/etc.]
- Language: [Node.js/Python/etc.]
- Database: [Specify]
- Authentication: [JWT/OAuth/etc.]

## Endpoints
- GET /api/[resource]
- POST /api/[resource]
- PUT /api/[resource]/:id
- DELETE /api/[resource]/:id

## Features
- RESTful design
- Input validation
- Error handling
- Rate limiting
- API documentation

## Security
- Authentication required
- Input sanitization
- SQL injection prevention
- CORS configuration`,
      isPublic: true,
      usageCount: 0,
    },
  ]

  for (const template of templates) {
    await prisma.template.upsert({
      where: { name: template.name },
      update: {},
      create: template,
    })
  }

  console.log('Seeded templates successfully')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
