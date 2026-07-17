# Analytics Event Map

Provider abstraction lives in `lib/analytics/`. In development the **console provider**
logs every event visibly (red `[analytics]` line) so QA can confirm firing. Swap to GA4 /
Meta / GoHighLevel via `NEXT_PUBLIC_ANALYTICS_PROVIDER` with no page changes.

All 22 contract events are enforced by a test (`test/analytics.test.ts`).
Payloads carry **non-sensitive context only** — never PII or financial data.

| Event | Fires when | Key props |
|---|---|---|
| `home_inventory_click` | Home → Browse Inventory (hero, paths, featured) | `where` |
| `home_financing_click` | Home → Explore Financing | `where` |
| `home_sell_car_click` | Home → Sell Your Car | `where` |
| `inventory_search` | Inventory search field committed | `q` |
| `inventory_filter_change` | Any inventory filter/sort changes | `filter`, `value` |
| `vehicle_card_click` | A vehicle card / its CTA is clicked | `stock`, `model` |
| `vdp_view` | Vehicle Detail Page mounts | `stock`, `model`, `price` |
| `vdp_gallery_interaction` | Gallery thumbnail selected | `stock`, `index` |
| `payment_calculator_start` | First interaction with the calculator | `stock` |
| `payment_calculator_complete` | Down/term committed | `stock`, `down`, `term`, `monthly` |
| `finance_cta_click` | Apply Securely / Continue to Secure Application clicked | `where`, `stock` |
| `dealercenter_application_redirect` | User is sent to the DealerCenter secure app | `stock` |
| `call_click` | Any click-to-call | `where` |
| `text_click` | Any click-to-text | `where` |
| `whatsapp_click` | Any WhatsApp link | `where` |
| `test_drive_start` | Test-drive form opened | `stock` |
| `test_drive_submit` | Test-drive form submitted | `stock` |
| `sell_car_start` | Sell form first edited | — |
| `sell_car_submit` | Sell form submitted | `make`, `model`, `year` |
| `trade_in_start` | Trade form first edited | — |
| `trade_in_submit` | Trade form submitted | `make`, `model` |
| `language_change` | EN/ES switcher toggled | `to` |
