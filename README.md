# NEXUS AI

**One Platform. Infinite Possibilities.**

A modern, premium full-stack AI platform built with Next.js 15, TypeScript, Tailwind CSS, Prisma, PostgreSQL, Auth.js, Google Gemini and OpenAI.

## Features

- **AI Chat** — Conversations with model selection and history
- **AI Writer** — Article, blog, email, social post, rewrite, grammar, summary, translate
- **Code Assistant** — Generate, explain, debug and optimize code
- **Document Analysis** — Upload and analyze text documents
- **Authentication** — Secure register/login with bcrypt password hashing
- **User Dashboard** — Credits, stats, recent activity
- **Admin Panel** — User management, platform stats (role-protected)
- **Multi-language** — English, Uzbek, Russian (i18n ready)
- **Dark / Light / System** theme
- **100% Responsive** — Mobile, tablet, desktop
- **Apple-inspired Premium UI**

## Tech Stack

| Layer | Technology |
|-------|------------|
| Frontend | Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS, Framer Motion |
| Backend | Next.js Route Handlers |
| Database | PostgreSQL + Prisma ORM |
| Auth | Auth.js (NextAuth v5) with Credentials |
| AI | Google Gemini API, OpenAI API (adapter architecture) |
| UI | Radix UI primitives, Lucide icons |

## Prerequisites

- Node.js 18+
- PostgreSQL database
- Google Gemini API key and/or OpenAI API key

## Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Configure environment
cp .env.example .env
# Edit .env with your DATABASE_URL, AUTH_SECRET, GEMINI_API_KEY, OPENAI_API_KEY

# 3. Setup database
npx prisma db push
npm run db:seed

# 4. Run development server
npm run dev
```

Open http://localhost:3000

### Default Admin Account

After seeding:
- Email: admin@nexusai.com (or ADMIN_EMAIL)
- Password: ChangeMeSecure123! (or ADMIN_PASSWORD)

## Environment Variables

See .env.example for the full list.

Generate AUTH_SECRET:
```bash
openssl rand -base64 32
```

## Project Structure

```
nexus-ai/
├── prisma/schema.prisma
├── prisma/seed.ts
├── src/app/          # Pages and API routes
├── src/components/   # UI and layout
├── src/lib/          # Auth, AI, database, validations
├── src/i18n/         # Translations
├── .env.example
├── package.json
└── README.md
```

## AI Provider Architecture

Providers use an adapter pattern in src/lib/ai/provider.ts.
API keys are server-side only.

## Security

- bcrypt password hashing
- JWT sessions
- Server-side role checks
- Zod validation
- Prisma parameterized queries
- Ownership checks

## Deployment (Vercel)

1. Push to GitHub
2. Import in Vercel
3. Set environment variables
4. Use hosted PostgreSQL (Neon, Supabase, etc.)
5. Deploy

## License

Private / All rights reserved.
