# Migration Inventory — `deasa-site-preview.html` → `deasa-web`

**Reference implementation (behavioral source of truth):** `deasa-site-preview.html`
Source on disk: `site/head.html` + `site/provider.js` + `site/app.js` (verified byte-identical to the shipped preview). This inventory is mapped from that file — not from the written brief.

**Target:** existing `deasa-web` Next.js 14 app. Baseline verified green (typecheck clean, 15/15 tests) before migration. Work happens on branch `staging/preview-migration`.

---

## A. Routes (preview `route={page,id}` → Next App Router)

| Preview page | Preview trigger | deasa-web route | Status |
|---|---|---|---|
| `home` | default | `app/page.tsx` → `HomeContent` | exists |
| `inventory` | nav / CTAs | `app/inventory/page.tsx` → `InventoryBrowser` | exists |
| `vdp` (id) | card click | `app/inventory/[stock]/page.tsx` → `VdpContent` | exists |
| `financing` | nav | `app/financing/page.tsx` → `FinancingContent` | exists |
| `apply` (id) | Apply CTA | `app/apply/page.tsx` → `ApplyContent` | exists |
| `sell` | nav / path card | `app/sell-your-car/page.tsx` → `SellContent` | exists |
| `trade` | (shared flow) | `app/trade-in/page.tsx` → `TradeContent` | exists |
| `about` | nav | `app/about/page.tsx` → `AboutContent` | exists |
| `contact` | nav | `app/contact/page.tsx` → `ContactContent` | exists |

Routing model differs by design: preview is a single-file client router; production uses real URLs + server components. **No-dead-end routing** (every screen hands off) is preserved via the existing page links + the new sticky/next-action wiring.

## B. State objects (preview globals → production state)

| Preview global | Purpose | Production home |
|---|---|---|
| `route {page,id}` | client router | Next App Router (URLs) |
| `lang` | active locale | `lib/i18n/context` (exists; cookie-persisted) |
| `invState {q,make,body,maxP,sort}` | inventory filters | `InventoryBrowser` local state (exists) |
| `calc {down,term,prev}` | payment calculator | `PaymentCalculator` state (exists) |
| `gallerySel` | gallery index | `VehicleGallery` state (exists) |
| `session {gallery,favorited,openedCalc,returned,promptDismissed}` | affordability-prompt gating | **NEW** `useAffordabilityPrompt` (session-scoped) |
| `PP` (PreferenceProvider) | device persistence | **NEW** `lib/preferences` (ported, typed) |
| `sell {ok,kind}` | lead success state | forms local state (exists) |
| `mmOpen` | mobile menu | `Header` state (exists) |

## C. Interactions (preview → production)

Preserved (already in repo, reconcile only): nav, language switch + crossfade, inventory search/filter/sort, payment calculator recalculation, gallery, breakdown expand, lead submit + success, contact channel selection, mobile menu.

Preserved (net-new wiring this migration): favorites toggle, recently-viewed recording, gentle personalization reorder (“reordered for you”), “continue where you left off,” fits-budget tag, gated affordability prompt, adaptive mobile sticky, preferences panel (view/remove/reset).

Dropped (preview-only): `runDiag()` / diagnostics panel, `alert()` handoffs, "Real photo on live site" / "Sample" / sample-review overlays, any customer-facing engineering copy.

## D. Copy decks

Preview holds two independent decks in `T.en` / `T.es` (≈120 keys each). deasa-web already has typed dictionaries `lib/i18n/dictionaries/{en,es}.ts` with `DictKey` typing + English fallback. **Action:** port the net-new preview keys (personalization notes, affordability prompt, recently/continue, fits-budget, preferences panel, pending labels) into the existing dictionaries — independent EN/ES, not machine-translated. Channel wording stays independent (ES → WhatsApp-first surfacing).

## E. Preference behavior (the core net-new system)

Preview `PreferenceProvider` (device-level, first-party, denylist-guarded, TTL, memory fallback; 31/31 Node tests + 10/10 live checks). Persists only non-sensitive signals: recently-viewed, favorites, language, contact channel, body/fuel interest, and affordability **only when explicitly chosen**. Never persists SSN/ITIN/credit/income/banking/license/documents.

**Action:** port verbatim behavior into `lib/preferences/` as a typed client module + React context, mounted in `components/Providers.tsx`. Keep the denylist, TTL (90d), recently-viewed cap (12) + prune (60d), corrupt-blob guard, and localStorage→memory fallback. Personalization only **reorders/recommends** — never hides inventory.

## F. Unfinished / preview-only CTAs → production dispositions

| CTA | Preview behavior | Production |
|---|---|---|
| Apply Securely | `alert()` showing DealerCenter URL | Real outbound to `siteConfig.dealercenter.applyUrl` (env) via `ApplyContent` handoff |
| Vehicle history | link fires analytics only | **Disabled / "Pending"** until provider + per-VIN URLs exist (`FEATURES.historyReports`) |
| Sell / Trade / Test drive | success state, no destination | `SubmissionProvider` abstraction → staging local/mock (`/api/leads/*`), pending real routing (GoHighLevel/webhook/email/DealerCenter) |
| Diagnostics | live provider checks | Removed from product (kept as dev tests) |
| Contact channels | analytics + tel/sms/wa intent | Real `tel:` / `sms:` / `wa.me` (exists in `lib/config`) |

---

## Migration inventory — five buckets

### 1) Already exists (reconcile, don't rebuild)
Routing, layout/header/footer/mobile nav, i18n + typed EN/ES dictionaries + cookie locale, analytics abstraction + event map, `InventoryProvider` abstraction + `MockInventoryProvider` (behind `INVENTORY_PROVIDER` env), `VehicleCard` / `VehicleGallery` / `PaymentCalculator` / `VdpContent`, sell/trade/test-drive forms + `/api/leads/*` mock endpoints, centralized `DISCLAIMERS` + `CLAIMS_NEEDING_REVIEW` + `REPRESENTATIVE_APR`, env-driven `siteConfig`, branded placeholder image ("Photo coming soon"), SEO/JSON-LD/sitemap/robots, vitest suite.

### 2) Must be preserved exactly (behavioral parity)
Independent EN/ES decks; channel adaptation (EN text/call-first, ES WhatsApp-first, all available both); inventory search/filter/sort; VDP sequence (desire → facts → transparency breakdown → affordability → trust → next action); itemized price breakdown; payment calculator + recalculation; financing guidance flow (no credit questions first); sell/trade lead flow; apply handoff; no-dead-end routing; favorites; recently-viewed; gentle personalization (reorder/recommend, never hide); device-level preference persistence with reset/remove.

### 3) Preview-only (drop from production)
Diagnostics button/panel + `runDiag`; `alert()` handoffs; preview labels ("Real photo on live site," "2nd photo on hover," "Sample," "real reviews via API on the live site," "Interactive map on the live site"); any customer-facing engineering language; the single-file inline-JS architecture itself.

### 4) Must be replaced/productionized
Inline JS → React/TS components; mock inventory → kept behind `INVENTORY_PROVIDER` flag pending real feed; placeholder images → `VehicleImage` (real URL when feed provides, branded placeholder otherwise); sample reviews / delivery content → hidden behind `FEATURES.socialProof` until real Google/API data; alerts → real handoff/submission; analytics-only CTAs → real destinations or "Pending"; hardcoded fee/APR/tax → centralized `lib/pricing` with clearly-labeled unconfirmed estimates; hardcoded business values → `siteConfig`.

### 5) Business configuration still missing (do not invent — label in staging)
| Item | Current | Needed |
|---|---|---|
| Inventory feed | mock behind flag | Real DealerCenter feed / approved temp public-inventory provider |
| History reports | none | Provider + per-VIN URLs (CTA "Pending" until then) |
| Sell/Trade/Test-drive destination | mock `/api/leads/*` | GoHighLevel / webhook / email / DealerCenter routing choice |
| Representative APR | `0.089` (illustrative) | Owner/lender-confirmed value |
| Tax rate | `~9.375%` estimate | Confirm rate logic |
| Registration estimate | `$450` estimate | Confirm DMV estimate method |
| Dealer doc fee | `$85` (CA max) | Confirm actual fee |
| Inspection claim | "inspected" | Confirm process / point count |
| Warranty per vehicle | per-record flag | Confirm which vehicles qualify |
| Availability status | "Available" | Real-time from feed |
| Google rating | sample | Real rating via API |
| Years / customers served | "since 2021" sample | Confirm founding year / counts |

Confirmed business config supplied and applied to `siteConfig` / env: DEASA AUTO SALES LLC · 650-216-8391 · 1655 El Camino Real STE B, San Carlos, CA 94070 · DealerCenter apply URL · channel priority (EN text/call, ES WhatsApp).
