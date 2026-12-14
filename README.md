# Redcord

A full-stack Discord clone built with Next.js 15, featuring real-time messaging, voice/video chat, server management, and role-based permissions.

Live demo: [redcord-one-omega.vercel.app](https://redcord-one-omega.vercel.app)

## Features

- **Authentication** — User sign-up and sign-in with Clerk
- **Servers** — Create, edit, delete, and join servers with shareable invite links
- **Channels** — Text, audio, and video channels with role-based management
- **Real-time Messaging** — Socket.io powered instant messaging with edit/delete support
- **Video & Audio Chat** — LiveKit powered voice and video rooms
- **Direct Messages** — Private 1-on-1 conversations between server members
- **File Sharing** — Image and attachment uploads via UploadThing
- **Dark / Light Mode** — Theme toggle powered by `next-themes`

## Tech Stack

- **Framework**: Next.js 15 (App Router + Pages Router for Socket.io)
- **Language**: TypeScript
- **Styling & UI**: Tailwind CSS 4, Radix UI, Lucide React
- **Authentication**: Clerk
- **Database**: PostgreSQL with Prisma ORM
- **State & Data**: Zustand, TanStack React Query
- **Real-time**: Socket.io
- **Voice & Video**: LiveKit
- **File Storage**: UploadThing

## Getting Started

### Prerequisites

- Node.js 18+
- PostgreSQL database (e.g., Neon)
- Clerk, LiveKit, and UploadThing accounts

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/Magneto008/Redcord.git
   cd Redcord
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Configure environment variables in `.env`:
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

4. Generate the Prisma client and push the schema:
   ```bash
   npx prisma generate
   npx prisma db push
   ```

5. Start the development server:
   ```bash
   npm run dev
   ```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
Redcord/
├── app/                     # Next.js App Router (auth, invite, main, API routes)
├── components/              # UI, chat, modal, navigation, provider, and server components
├── hooks/                   # Custom React & Socket.io hooks
├── lib/                     # Prisma client, auth profile helpers, UploadThing config
├── pages/api/socket/        # Socket.io server & real-time message handlers
└── prisma/
    └── schema.prisma        # Database schema
```

## Scripts

```bash
npm run dev     # Start dev server with Turbopack
npm run build   # Build for production with Turbopack
npm run start   # Start production server
npm run lint    # Run ESLint
```
