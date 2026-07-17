# Production Readiness Checklist

## Verified in this environment (PASS)
- [x] All 8 routes + apply + api render (HTTP 200)
- [x] Shared header/footer on every page
- [x] Mobile navigation (burger menu) implemented
- [x] Language switcher functional (EN/ES, cookie-persisted, server reads initial locale)
- [x] No broken images (branded SVG placeholder when a photo URL is absent)
- [x] No dead primary buttons (all CTAs route or act)
- [x] Forms validate (name/phone required; sell & trade require vehicle basics)
- [x] Financing CTAs route to the **configurable** DealerCenter URL via the intermediate page
- [x] Analytics events fire (console provider logs in dev; contract test passes)
- [x] SEO metadata renders (unique titles, meta description, canonical, OG, Twitter)
- [x] Structured data renders (AutoDealer, Vehicle on VDP, Breadcrumb)
- [x] Clean URLs (`/inventory/D2418`) and server-rendered VDP content
- [x] `sitemap.xml` (static + all VDPs) and `robots.txt` generated
- [x] `npm run typecheck` passes
- [x] `npm run build` passes (VDPs prerender as static HTML)
- [x] `npm run test` passes (15/15)
- [x] Reduced-motion respected; semantic HTML; focus-visible outlines; sr-only labels
- [x] No sensitive-data collection anywhere on the site

## Pending before production (owner / integration)
- [ ] Live deploy to Vercel (one command — see README) and set env vars
- [ ] Real DealerCenter secure-app URL confirmed
- [ ] Official inventory feed connected (swap provider) + photo CDN host allow-listed
- [ ] GA4 / Meta / GoHighLevel destinations wired (set provider + IDs)
- [ ] Lead webhook (GoHighLevel) connected to the mock endpoints
- [ ] Marketing claims confirmed (see docs/CLAIMS-REVIEW.md)
- [ ] Confirmed hours, map link, and any staff/language claims
- [ ] Full Spanish pass on secondary body copy (nav/CTAs/financing/contact/legal already done)
- [ ] Real vehicle-history links per VIN
- [ ] Lighthouse/Core Web Vitals check on the deployed URL (build is lean: ~87 kB shared JS, no heavy libs)
