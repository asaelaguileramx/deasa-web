# DEASA Auto Sales — Web (Staging, Milestone 1)

One cohesive, deployable Next.js website consolidating the approved DEASA experience.
DealerCenter remains the system of record (credit apps, CRM, contracts, funding); this
site owns the customer-facing experience: browse, financing confidence, sell/trade, and contact.

- **Framework:** Next.js 14 (App Router) + TypeScript, strict mode
- **Rendering:** Server-rendered/SSG vehicle pages for SEO; client interactivity where needed
- **Styling:** One design system in `app/globals.css` (approved tokens; no redesign)
- **No sensitive data:** the site never collects SSN/ITIN/license/paystubs/bank/credit data

---

## Quick start

```bash
npm install
cp .env.example .env.local     # fill in real values (see below)
npm run dev                    # http://localhost:3000
```

Verification scripts (all currently green):

```bash
npm run typecheck   # tsc --noEmit
npm run build       # next build (VDPs prerender as static HTML)
npm run test        # vitest (provider, analytics contract, i18n, payment math)
```

---

## Deploy to Vercel (one command → live staging URL)

This app is Vercel-ready (framework auto-detected, no config needed).

**Option A — CLI**
```bash
npm i -g vercel
vercel            # first run links/creates the project → preview URL
vercel --prod     # production staging URL
```

**Option B — Git import**
Push this repo to GitHub and click **New Project** in the Vercel dashboard; it auto-detects Next.js.

Set the environment variables from `.env.example` in the Vercel project settings before/after first deploy.

---

## Environment variables

All external URLs and contact details are configurable — no code edits needed. See `.env.example`.
Key ones:

| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_PHONE` / `NEXT_PUBLIC_PHONE_E164` | Click-to-call / display |
| `NEXT_PUBLIC_WHATSAPP` | WhatsApp deep link |
| `NEXT_PUBLIC_ADDRESS` / `NEXT_PUBLIC_MAP_URL` / `NEXT_PUBLIC_HOURS` | Contact + directions |
| `NEXT_PUBLIC_SITE_URL` | Canonical/OG/sitemap base URL |
| `NEXT_PUBLIC_DEALERCENTER_APPLY_URL` | **Secure credit application hand-off** (financing routes here) |
| `INVENTORY_PROVIDER` | `mock` today; `feed` when the official DealerCenter feed lands |
| `NEXT_PUBLIC_ANALYTICS_PROVIDER` | `console` (dev) · `ga4` · `meta` · `gohighlevel` |
| `NEXT_PUBLIC_GA4_ID` / `NEXT_PUBLIC_META_PIXEL_ID` | Analytics destinations |
| `LEADS_WEBHOOK_URL` | Future GoHighLevel forwarding for lead forms |

---

## Architecture

```
app/                     Routes (App Router). Server pages own metadata + data + JSON-LD.
  page.tsx               Home
  inventory/             Listing (filter/sort/search) + [stock] VDP (SSG, per-vehicle metadata)
  financing/  apply/     Financing experience + intermediate "Apply Securely" hand-off
  sell-your-car/ trade-in/ about/ contact/
  api/leads/*            Mock lead endpoints (structured for GoHighLevel)
  sitemap.ts  robots.ts
components/               Reusable UI, forms, and per-page client bodies
lib/
  inventory/             Provider interface + MockInventoryProvider + factory (SWAP POINT)
  analytics/             Event contract + provider abstraction (console/ga4/meta) + context
  i18n/                  Dictionaries (en full, es for key surfaces) + resolver + context
  disclaimers.ts         ONE source of truth for legal copy + claims needing owner sign-off
  seo.ts  config.ts  payment.ts
```

### Swapping in the real inventory feed
When the official DealerCenter feed is ready, implement `InventoryProvider`
(`lib/inventory/types.ts`) once as `DealerCenterFeedProvider`, and return it from
`getInventoryProvider()` in `lib/inventory/index.ts` based on `INVENTORY_PROVIDER=feed`.
**No page or component changes** — the UI depends only on the interface. Add the photo
CDN host to `next.config.mjs` `images.remotePatterns` (a Blob/`images.deasaautosales.com`
pattern is already present).

### Analytics
`useAnalytics()` returns a typed `track(name, props)`. Swap destinations by setting
`NEXT_PUBLIC_ANALYTICS_PROVIDER`; page logic never changes. See `docs/ANALYTICS.md`.

### Bilingual
`useT()` resolves strings via `lib/i18n`. English is complete; Spanish covers nav, CTAs,
financing, contact, and legal (intentionally written, with English fallback elsewhere).
The switcher persists locale in a cookie; the server reads it for the initial `<html lang>`.

---

## Docs
- `docs/ANALYTICS.md` — event map (every event + where it fires)
- `docs/EXTERNAL-URLS.md` — external URLs/values still needed
- `docs/PRODUCTION-READINESS.md` — readiness checklist
- `docs/KNOWN-LIMITATIONS.md` — known limitations
- `docs/CLAIMS-REVIEW.md` — marketing claims requiring owner confirmation
