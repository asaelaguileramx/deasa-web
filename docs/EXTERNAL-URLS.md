# External URLs & Values Still Needed

Fill these in as environment variables (see `.env.example`) before production.

## Required for correct behavior
1. **DealerCenter secure credit-application URL** — `NEXT_PUBLIC_DEALERCENTER_APPLY_URL`.
   Currently defaults to `https://www.deasaautosales.com/apply-online/` (placeholder).
   This is where **all** financing CTAs hand off. Confirm the exact secure-app URL.
2. **Canonical site URL** — `NEXT_PUBLIC_SITE_URL` (staging + production hostnames).
   Drives canonical tags, Open Graph URLs, and the sitemap.
3. **Confirmed hours of operation** — `NEXT_PUBLIC_HOURS` (currently placeholder text).
4. **Google Maps directions URL** — `NEXT_PUBLIC_MAP_URL` (confirm the exact place link).

## Analytics / lead destinations
5. **GA4 Measurement ID** — `NEXT_PUBLIC_GA4_ID` (+ set provider to `ga4`).
6. **Meta Pixel ID** — `NEXT_PUBLIC_META_PIXEL_ID` (if used).
7. **GoHighLevel inbound webhook** — `LEADS_WEBHOOK_URL` for sell/trade/test-drive leads.

## Inventory
8. **Official DealerCenter inventory feed** — endpoint/credentials for the real feed
   (replaces the mock provider). Add its photo CDN host to `next.config.mjs`.
9. **Vehicle history report links** — real CARFAX/AutoCheck URLs per VIN (VDP placeholder today).

## Assets
10. **Real vehicle photos** (arrive with the feed) and an **Open Graph share image**
    (`/public` + reference in `lib/seo.ts`) for richer link previews.
