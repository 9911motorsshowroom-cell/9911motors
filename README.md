# 9911 Motors

Production-ready website for **9911 Motors** — a luxury car dealership in Ulaanbaatar, Mongolia. Built with Next.js 16 (App Router), TypeScript, Tailwind CSS 4, and Supabase.

- **Tagline:** Luxury Cars Showroom
- **Phone:** 9911 8113
- **Address:** Sky Garden, Khan-Uul District, Ulaanbaatar, Mongolia

## Features

- Bilingual UI (Mongolian / English) with persisted language preference
- Light/dark theme with no flash-of-unstyled-content
- Public site: Home, Inventory (search/filter/sort), Vehicle details, About, Contact
- Two inventory categories: **Available in Mongolia** and **Import On Demand**
- Admin panel (Supabase-authenticated): dashboard, manage vehicles, add/edit/delete, mark sold/featured, multi-image upload
- SEO: metadata, Open Graph, JSON-LD structured data, sitemap, robots.txt
- Works fully on mock data with zero configuration, and switches to Supabase automatically once env vars are set

## Tech Stack

- [Next.js 16](https://nextjs.org/) (App Router, Server Actions)
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS 4](https://tailwindcss.com/)
- [Supabase](https://supabase.com/) (Postgres, Auth, Storage)
- [Vercel](https://vercel.com/) deployment ready

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Run locally (no setup required)

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Without any environment variables, the site runs on built-in **mock data** (12 sample vehicles) so you can explore every page immediately. The admin panel will require Supabase to be configured (see below) since it relies on Supabase Auth.

### 3. Connect Supabase (required for admin + persistence)

Copy the example env file and fill in your project credentials:

```bash
cp .env.example .env.local
```

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project-ref.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-public-key
```

Then run the SQL migrations in `supabase/migrations` (in order) against your Supabase project — see [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md) for full instructions.

## Project Structure

```
src/
  app/                  Routes (App Router)
    page.tsx            Home
    inventory/          Inventory listing + filters
    vehicles/[slug]/    Vehicle detail page
    about/              About page
    contact/            Contact page + form action
    admin/              Authenticated admin panel
    sitemap.ts          Dynamic sitemap
    robots.ts           Robots rules
  components/           UI components grouped by feature
  lib/
    config.ts           Site-wide branding/config
    types.ts            Shared TypeScript types
    data.ts             Data access layer (Supabase or mock)
    mock-data.ts        Built-in sample inventory
    i18n/                Mongolian/English dictionary + provider
    theme/               Light/dark theme provider
    supabase/            Supabase client/server/middleware helpers
supabase/
  migrations/            SQL migrations (schema, RLS, storage, contact)
  seed.sql               Sample inventory data
docs/
  DEPLOYMENT.md          Supabase + Vercel deployment guide
  ADMIN_GUIDE.md         How to use the admin panel
```

## Scripts

| Command         | Description                |
| ---------------- | -------------------------- |
| `npm run dev`    | Start the dev server        |
| `npm run build`  | Production build             |
| `npm run start`  | Start the production server |
| `npm run lint`   | Run ESLint                   |

## Documentation

- [Deployment Guide](docs/DEPLOYMENT.md) — set up Supabase, run migrations, deploy to Vercel
- [Admin Guide](docs/ADMIN_GUIDE.md) — how to manage inventory from the admin panel
