# Discord Clone

A full-stack Discord clone built with Next.js 15, featuring real-time messaging, voice/video chat, server management, and more.

## Features

- **Authentication** - User signup/signin with Clerk
- **Servers** - Create, edit, delete, and join servers
- **Channels** - Text, audio, and video channels with category management
- **Real-time Messaging** - Socket.io powered instant messaging
- **Video/Audio Chat** - LiveKit powered voice and video calls
- **Direct Messages** - Private conversations between members
- **File Sharing** - Image and file uploads via UploadThing
- **Dark/Light Mode** - Theme toggle support
- **Invite System** - Shareable server invite links

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS 4
- **UI Components**: Radix UI
- **Authentication**: Clerk
- **Database**: PostgreSQL (Neon) with Prisma ORM
- **State Management**: Zustand
- **Real-time**: Socket.io
- **Video/Audio**: LiveKit
- **File Storage**: UploadThing

## Getting Started

### Prerequisites

- Node.js 18+
- PostgreSQL database (or Neon cloud account)
- Clerk account
- LiveKit account
- UploadThing account

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd discord-clone
```

2. Install dependencies:
```bash
npm install
```

3. Configure environment variables:
```bash
cp .env.example .env
```

Required variables in `.env`:
```env
# Clerk
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_...
CLERK_SECRET_KEY=sk_test_...
NEXT_PUBLIC_CLERK_SIGN_IN_URL=/sign-in
NEXT_PUBLIC_CLERK_SIGN_UP_URL=/sign-up
NEXT_PUBLIC_CLERK_SIGN_UP_FALLBACK_REDIRECT_URL=/
NEXT_PUBLIC_CLERK_SIGN_IN_FALLBACK_REDIRECT_URL=/

# Database
DATABASE_URL=postgresql://...

# UploadThing
UPLOADTHING_TOKEN=...
UPLOADTHING_APP_ID=...

# LiveKit
LIVEKIT_API_KEY=...
LIVEKIT_API_SECRET=...
NEXT_PUBLIC_LIVEKIT_URL=wss://...

# App
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

4. Generate Prisma client:
```bash
npx prisma generate
```

5. Push database schema:
```bash
npx prisma db push
```

6. Start development server:
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
discord-clone/
├── app/                    # Next.js App Router
│   ├── (auth)/            # Auth routes (sign-in, sign-up)
│   ├── (main)/            # Main app routes
│   │   ├── (routes)/      # Server, channels, conversations
│   │   └── layout.tsx     # Main layout
│   ├── api/               # API routes
│   └── layout.tsx         # Root layout
├── components/            # React components
│   ├── chat/              # Chat components
│   ├── modals/            # Modal components
│   ├── navigation/        # Navigation components
│   ├── providers/         # Context providers
│   ├── server/            # Server components
│   └── ui/                # Base UI components
├── hooks/                 # Custom hooks
├── lib/                   # Utilities & configs
│   ├── db.ts              # Prisma client
│   └── utils.ts           # Helper functions
└── prisma/
    └── schema.prisma      # Database schema
```

## Available Scripts

```bash
npm run dev          # Start dev server with Turbopack
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint
```

## License

MIT
