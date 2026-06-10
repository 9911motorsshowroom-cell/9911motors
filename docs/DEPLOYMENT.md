# Deployment Guide

This guide walks through setting up Supabase and deploying the 9911 Motors site to Vercel.

## 1. Create a Supabase project

1. Go to [supabase.com](https://supabase.com/) and create a new project.
2. Note your **Project URL** and **anon public key** from **Settings → API** — you'll need these for environment variables.

## 2. Run the database migrations

Run the SQL files in `supabase/migrations/` **in order** using the Supabase SQL Editor (**SQL Editor → New query**, paste contents, run), or via the Supabase CLI:

```bash
supabase link --project-ref your-project-ref
supabase db push
```

Migration order:

1. `0001_init.sql` — creates the `vehicles` and `vehicle_images` tables, enums, indexes, and `updated_at` trigger
2. `0002_rls.sql` — enables Row Level Security: public read access, authenticated-only writes
3. `0003_storage.sql` — creates the `vehicle-images` public storage bucket and its access policies
4. `0004_contact_messages.sql` — creates the `contact_messages` table for the contact form

## 3. (Optional) Seed sample inventory

To populate the database with 12 sample vehicles for demo purposes, run `supabase/seed.sql` in the SQL Editor. Skip this step for a production launch with real inventory.

## 4. Create an admin account

The admin panel uses Supabase Auth. Public sign-up is disabled (`enable_signup = false`), so create the admin account manually:

1. In the Supabase dashboard, go to **Authentication → Users → Add user**.
2. Enter the admin's email and a strong password.
3. Confirm the user (toggle "Auto Confirm User" or confirm via the emailed link).

This account can now sign in at `/admin/login`.

## 5. Configure environment variables

Create `.env.local` (for local development) from `.env.example`:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project-ref.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-public-key
```

## 6. Deploy to Vercel

1. Push this repository to GitHub (or your Git provider of choice).
2. In [Vercel](https://vercel.com/new), import the repository.
3. Add the same environment variables (`NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`) under **Project Settings → Environment Variables**.
4. Deploy. Vercel will detect the Next.js framework automatically.

## 7. Post-deploy checklist

- [ ] Visit `/admin/login` and sign in with the admin account created in step 4
- [ ] Add at least one vehicle through the admin panel and confirm images upload correctly
- [ ] Verify `/sitemap.xml` and `/robots.txt` resolve correctly
- [ ] Update `siteConfig.url` in `src/lib/config.ts` if the production domain differs from `https://9911motors.mn`
- [ ] Replace `public/og-image.jpg` with a real Open Graph preview image (1200x630)
