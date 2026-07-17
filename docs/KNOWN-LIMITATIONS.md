# Known Limitations

1. **Mock inventory.** Vehicles are realistic but not real availability. The UI consumes the
   provider interface only; connecting the real DealerCenter feed replaces one file.
2. **Placeholder vehicle photos.** Real photos arrive with the feed; until then a branded
   line-art placeholder renders ("Photo coming soon") so there are never broken images.
3. **Lead endpoints are mock.** `/api/leads/*` validate and log (server console) and return
   `{ok:true}`, structured for GoHighLevel. No CRM is connected yet; no data is persisted.
4. **Financing is a hand-off, by design.** The site never collects regulated financial data;
   it routes to the configurable DealerCenter secure application.
5. **Payment calculator is illustrative.** Uses a representative APR (`lib/disclaimers.ts`,
   `REPRESENTATIVE_APR`) with a centralized disclaimer. Set the real representative APR with the owner.
6. **Spanish is partial by scope (intentional for M1).** Nav, CTAs, financing, contact, and legal
   are fully translated; other body copy falls back to English until a full localization pass.
7. **No live URL or screenshots produced from the build environment.** The build sandbox has no
   browser (screenshot tooling's browser download is network-restricted) and the one-shot deploy
   tool requires inlining the entire source tree. The app is verified locally (typecheck/build/tests
   green, all routes 200) and deploys to a live URL in one command (see README).
8. **History report links are placeholders** (`#`) until real CARFAX/AutoCheck URLs are provided.
