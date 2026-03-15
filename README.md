# Meridian Crest Group — Full-Stack Website

Production-grade Next.js 14 website for Meridian Crest Group LLC, a cybersecurity, IT consulting, and AI risk management firm.

---

## Tech Stack

| Layer         | Technology                                            |
|---------------|-------------------------------------------------------|
| Framework     | Next.js 14 (App Router)                               |
| Language      | TypeScript                                            |
| Styling       | Tailwind CSS + custom design tokens                   |
| Auth          | NextAuth.js v4 (credentials + JWT)                    |
| Forms         | React Hook Form + Zod validation                      |
| Email         | Resend                                                |
| CMS/Content   | MDX (gray-matter + next-mdx-remote)                   |
| UI Components | Radix UI primitives + custom components               |
| Animation     | Framer Motion + CSS animations                        |
| Icons         | Lucide React                                          |
| Fonts         | Google Fonts (Cinzel + Exo 2)                         |

---

## Project Structure

```
meridian-crest/
├── app/
│   ├── (public)/               # Public-facing routes with Navbar + Footer
│   │   ├── layout.tsx          # Public layout wrapper
│   │   ├── page.tsx            # Homepage
│   │   ├── contact/            # Contact + lead capture
│   │   ├── services/
│   │   │   ├── cybersecurity/  # Cybersecurity service page
│   │   │   ├── ai-risk/        # AI & TPRM service page
│   │   │   └── it-consulting/  # IT Consulting service page
│   │   ├── case-studies/       # Case study list + [slug] detail
│   │   └── insights/           # Blog list + [slug] detail (MDX)
│   ├── api/
│   │   ├── auth/[...nextauth]/ # NextAuth handler
│   │   └── contact/            # Contact form API + rate limiting
│   ├── portal/                 # Protected client portal
│   │   ├── layout.tsx          # Portal layout + auth guard + sidebar
│   │   ├── login/              # Login page
│   │   └── dashboard/          # Main dashboard
│   ├── globals.css             # Global styles + design tokens
│   └── layout.tsx              # Root layout (fonts, metadata, providers)
├── components/
│   ├── ui/                     # Button, Card, Badge, Input, FormField, etc.
│   ├── layout/                 # Navbar, Footer
│   └── providers/              # AuthProvider, ToastProvider
├── lib/
│   ├── auth.ts                 # NextAuth configuration
│   ├── content.ts              # MDX content loader (blog + case studies)
│   ├── email.ts                # Resend email service
│   └── utils.ts                # Utility functions
├── content/
│   ├── blog/                   # MDX blog posts (*.mdx)
│   └── case-studies/           # MDX case studies (*.mdx)
├── types/                      # Shared TypeScript types
├── public/assets/              # Static assets (logo, circuit SVG, etc.)
├── tailwind.config.ts          # Design tokens + extended theme
├── next.config.ts              # Next.js config + security headers
└── .env.example                # Environment variables template
```

---

## Quick Start

### 1. Install dependencies

```bash
npm install
# or
yarn install
```

### 2. Configure environment variables

```bash
cp .env.example .env.local
```

Edit `.env.local` and fill in:
- `NEXTAUTH_SECRET` — generate with `openssl rand -base64 32`
- `NEXTAUTH_URL` — your deployment URL
- `RESEND_API_KEY` — from [resend.com](https://resend.com)
- `NEXT_PUBLIC_APP_URL` — your deployment URL

### 3. Run development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

---

## Key Pages & Routes

| Route                          | Description                               |
|-------------------------------|-------------------------------------------|
| `/`                            | Homepage                                  |
| `/services/cybersecurity`      | Cybersecurity Advisory page               |
| `/services/ai-risk`            | AI & Third-Party Risk page                |
| `/services/it-consulting`      | IT Strategy & Consulting page             |
| `/contact`                     | Contact form with validation + email      |
| `/case-studies`                | Case study listing                        |
| `/case-studies/[slug]`         | Individual case study (MDX)               |
| `/insights`                    | Blog listing                              |
| `/insights/[slug]`             | Individual blog post (MDX)                |
| `/portal/login`                | Client portal login (NextAuth)            |
| `/portal/dashboard`            | Client security dashboard (protected)     |
| `/api/contact`                 | Contact form API (rate-limited + validated)|

---

## Authentication

The portal uses NextAuth.js with a credentials provider.

### Demo mode (local only)
For local demos, you can enable the built-in demo users via environment variables (disabled by default):

- `PORTAL_DEMO_USERS_ENABLED=true`
- `PORTAL_DEMO_USERS_IN_PROD=false` (keep this false)

**Production setup:**
1. Replace the in-memory user lookup in `lib/auth.ts` with a real database query
2. Hash passwords with bcrypt before storing (already used for verification)
3. Set a strong `NEXTAUTH_SECRET` (minimum 32 characters)
4. Configure `NEXTAUTH_URL` to your production domain

---

## Content Management

### Adding a Blog Post

Create a new `.mdx` file in `content/blog/`:

```markdown
---
title: "Your Post Title"
description: "SEO description (150-160 chars)"
date: "2025-03-15"
author: "Author Name, CISSP"
category: "Cybersecurity"   # or "AI Risk", "Compliance", "IT Strategy"
tags: ["Zero Trust", "NIST"]
readingTime: "8 min read"
featured: false
---

## Your Content Here

Write in MDX format with full markdown support.
```

### Adding a Case Study

Create a new `.mdx` file in `content/case-studies/`:

```markdown
---
title: "Client Achievement Title"
client: "Client Name (or 'Confidential')"
industry: "Healthcare"
service: "Cybersecurity"
date: "2025-03-15"
duration: "6 months"
challenge: "One-sentence challenge description."
outcome: "One-sentence outcome description."
metrics:
  - label: "Key Metric"
    value: "42%"
    delta: "improvement description"
featured: true
---

## The Challenge
...
```

---

## Email Configuration

Email is handled by [Resend](https://resend.com).

1. Sign up at resend.com
2. Add your sending domain
3. Get your API key and add to `.env.local`
4. Update `EMAIL_FROM` to match your verified domain

The contact form sends two emails:
- **Lead notification** → your team (configurable via `EMAIL_TO_LEADS`)
- **Auto-reply** → the submitter (confirms receipt + next steps)

---

## Security Headers

Production security headers are configured in `next.config.ts`:
- `X-Content-Type-Options: nosniff`
- `X-Frame-Options: DENY`
- `X-XSS-Protection: 1; mode=block`
- Content Security Policy (CSP)
- Referrer Policy
- Permissions Policy

---

## Deployment

### Vercel (Recommended)

```bash
npx vercel --prod
```

Set environment variables in Vercel dashboard.

### Self-Hosted (Docker)

```bash
# Build
docker build -t mcg-website .

# Run
docker run -p 3000:3000 --env-file .env.local mcg-website
```

### Environment Variables Required for Production

| Variable               | Required | Description                    |
|-----------------------|----------|-------------------------------|
| `NEXTAUTH_SECRET`     | ✓        | JWT signing secret (32+ chars) |
| `NEXTAUTH_URL`        | ✓        | Production URL                 |
| `RESEND_API_KEY`      | ✓        | Email delivery                 |
| `NEXT_PUBLIC_APP_URL` | ✓        | Public URL for metadata        |
| `DATABASE_URL`        | Optional | For real user database         |

---

## Extending the Portal

The portal is designed to be extended with:

1. **Real user database** — Replace the `DEMO_USERS` array in `lib/auth.ts` with a Prisma/Drizzle query
2. **Document storage** — Integrate AWS S3 or Cloudflare R2 for report uploads
3. **Risk data API** — Connect the dashboard metrics to a real data source
4. **Notifications** — Wire the bell icon to real alert data

---

## Design System

The MCG design system is defined in `tailwind.config.ts` and `app/globals.css`.

**Primary Palette:**
- Background: `navy-900` (#070B18)
- Gold Accent: `gold-400` (#D4A843)
- Text: `text-primary` (#F2F4FF)
- Muted: `text-muted` (#7A8EAA)

**Typography:**
- Display/Headings: Cinzel (serif) — `font-display`
- Body/UI: Exo 2 (sans-serif) — `font-body`

---

## License

Proprietary — Meridian Crest Group LLC. All rights reserved.
