# AGENTS.md - Agentic Coding Guidelines

This file provides guidelines for AI agents working in this Discord Clone codebase.

## Project Overview

- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS 4 + Radix UI
- **Auth**: Clerk
- **Database**: Prisma
- **State**: Zustand
- **Real-time**: Socket.io + LiveKit

## Build/Lint/Test Commands

### Development
```bash
npm run dev          # Start dev server with Turbopack
```

### Build & Production
```bash
npm run build       # Build for production
npm run start       # Start production server
```

### Linting
```bash
npm run lint        # Run ESLint
```

### Testing
**Note**: No test framework is currently configured. If adding tests, use Vitest or Jest.

To run a single test when tests are added:
```bash
# Vitest
npx vitest run --reporter=verbose --testNamePattern="test name"

# Jest
npm test -- --testNamePattern="test name"
```

## Code Style Guidelines

### Imports
- Use absolute imports via path aliases configured in tsconfig.json
- Order: React imports → external libs → internal components → utilities
- Group imports logically (components, hooks, lib utilities)

```typescript
import { useState, useEffect } from "react";
import { Hash } from "lucide-react";
import MobileToggle from "@/components/mobile-toggle";
import { cn } from "@/lib/utils";
```

### TypeScript
- Use explicit types for function parameters and return types
- Use `type` for props and simple type aliases, `interface` for objects
- Avoid `any` (ESLint will warn, but allows it)
- Prefer strict null checks

```typescript
type ChatHeaderProps = {
  serverId: string;
  name: string;
  type: "channel" | "conversation";
  imageUrl?: string;
};
```

### Naming Conventions
- **Components**: PascalCase (e.g., `ChatHeader.tsx`, `ServerSidebar.tsx`)
- **Files**: kebab-case for utilities (e.g., `current-profile.ts`)
- **Props**: camelCase
- **Hooks**: camelCase starting with `use` (e.g., `useChat`)
- **Constants**: SCREAMING_SNAKE_CASE

### Component Structure
- Export components as default at the bottom
- Define prop types above the component
- Use functional components with TypeScript

```typescript
type Props = { ... };

const ComponentName = ({ prop1, prop2 }: Props) => {
  // hooks first
  // then state/effects
  // then handlers
  // then render
  return ( ... );
};

export default ComponentName;
```

### Styling with Tailwind
- Use `cn()` utility from `@/lib/utils` for conditional classes
- Follow dark-mode first: `dark:text-white`, `dark:bg-zinc-700/50`
- Use Tailwind merge pattern for component variants with cva

```typescript
import { cn } from "@/lib/utils";

<div className={cn(
  "base-class",
  condition && "conditional-class"
)} />
```

### Error Handling
- Use Zod for form validation
- Implement proper error boundaries
- Use try/catch for async operations
- Handle errors gracefully with user feedback

### Database (Prisma)
- Use Prisma Client singleton pattern (see `lib/db.ts`)
- Always import from `@prisma/client`
- Follow Prisma naming conventions (singular model names)

### API Routes
- Place in `app/api/` directory
- Use Route Handlers (Next.js 15 App Router)
- Return JSON responses with proper status codes
- Use Zod for request body validation

### State Management
- Use Zustand for global client state
- Use React Query (@tanstack/react-query) for server state
- Keep component-level state with useState/useReducer

## Project Structure

```
├── app/              # Next.js App Router pages
├── components/       # React components
│   ├── chat/         # Chat-related components
│   ├── modals/       # Modal components
│   ├── navigation/   # Navigation components
│   ├── providers/    # Context providers
│   ├── server/       # Server-related components
│   └── ui/           # Base UI components (Radix-based)
├── hooks/            # Custom React hooks
├── lib/              # Utility functions & configurations
│   ├── db.ts         # Prisma client
│   └── utils.ts      # cn() utility
├── prisma/           # Prisma schema
└── public/           # Static assets
```

## Common Libraries

- **Icons**: lucide-react
- **Forms**: react-hook-form + zod + @hookform/resolvers
- **UI Components**: Radix UI primitives (@radix-ui/react-*)
- **File Upload**: uploadthing + @uploadthing/react
- **Video/Audio**: @livekit/components-react
- **Dates**: date-fns

## Running the Application

1. Copy `.env` file and configure variables
2. Run `npx prisma generate` to generate Prisma client
3. Run `npm run dev` to start development server

## Linting Notes

- Uses ESLint with `next/core-web-vitals` and `next/typescript` configs
- `any` type is allowed (rule disabled)
- Ignore patterns: node_modules, .next, build, out, next-env.d.ts
