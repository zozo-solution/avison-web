# Avison Real Estate

Production real-estate website for **Avison Real Estate** (Prishtina, Kosovo) — property
listings for sale and rent, with a full admin dashboard. Built with Next.js (static export),
Supabase, and deployed to Cloudflare Pages.

**Live:** https://avison.zozo.solutions · **Admin:** https://avison.zozo.solutions/admin

## Stack

| Layer | Choice |
|-------|--------|
| Framework | Next.js 16 (App Router, `output: 'export'`) |
| Language | TypeScript |
| Styling | Tailwind CSS v4 (custom navy + gold design system, light/dark) |
| Backend | Supabase (Postgres + RLS + Auth + Storage) — shared `zozo-apps` project |
| Maps | Keyless Google Maps embed (no API key required) |
| Hosting | Cloudflare Pages (direct upload) |

## Features

**Public site**
- Home — hero search, stats, browse-by-type, featured listings, testimonials
- Properties — grid/list view, filters (type, listing, location, price, beds), keyword search, sorting, pagination
- Property detail — photo gallery + lightbox, spec grid, description (SQ/EN), features, map, agent card, contact form, similar properties, JSON-LD structured data
- About, Contact (with map + form), Agents
- Bilingual: Albanian (default) + English toggle
- Dark mode, mobile-first, SEO (per-page metadata, sitemap, robots, Open Graph)

**Admin dashboard** (`/admin`)
- Magic-link auth (Supabase), restricted to an admin allowlist
- Dashboard statistics
- CRUD: Properties (full form + multi-image upload to Storage), Agents, Categories, Locations, Testimonials
- Inquiries inbox (contact-form submissions)

## Data model

`avison_properties` supports: title (EN/SQ), slug, description (EN/SQ), price, currency,
property type, listing type, bedrooms, bathrooms, parking, area, lot size, year built,
energy class, furnished, address, neighborhood, city, country, lat/lng, features, amenities,
images, cover image, status, published, featured, agent, timestamps.

Related tables: `avison_agents`, `avison_locations`, `avison_categories`,
`avison_testimonials`, `avison_inquiries`, `avison_admins` (auth allowlist).

## Local development

```bash
npm install
cp .env.example .env.local   # fill in Supabase URL + publishable (anon) key
npm run dev
```

Only `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` (the publishable key)
are used client-side — both are safe to expose; Supabase RLS enforces access. The secret
key is **never** in the client bundle.

## Build & deploy

```bash
npm run build                       # -> static site in out/
node scripts/smoke-test.mjs <url>   # post-deploy verification
```

Deployed to the Cloudflare Pages project `avison`. HTML revalidates while hashed assets
cache forever (see `public/_headers`).

## Admin access

Admins are allowlisted in the `avison_admins` table (by email). To grant access, add the
email there and sign in via the magic link at `/admin`.
