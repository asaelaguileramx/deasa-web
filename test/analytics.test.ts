import { describe, it, expect } from "vitest";
import { ANALYTICS_EVENTS } from "@/lib/analytics/events";
import { ConsoleAnalyticsProvider } from "@/lib/analytics/provider";

const REQUIRED = [
  "home_inventory_click","home_financing_click","home_sell_car_click","inventory_search",
  "inventory_filter_change","vehicle_card_click","vdp_view","vdp_gallery_interaction",
  "payment_calculator_start","payment_calculator_complete","finance_cta_click",
  "dealercenter_application_redirect","call_click","text_click","whatsapp_click",
  "test_drive_start","test_drive_submit","sell_car_start","sell_car_submit",
  "trade_in_start","trade_in_submit","language_change",
];

describe("analytics contract", () => {
  it("covers every required event", () => {
    for (const e of REQUIRED) expect(ANALYTICS_EVENTS).toContain(e);
  });
  it("has no duplicate events", () => {
    expect(new Set(ANALYTICS_EVENTS).size).toBe(ANALYTICS_EVENTS.length);
  });
  it("console provider tracks without throwing", () => {
    const p = new ConsoleAnalyticsProvider();
    expect(() => p.track({ name: "vdp_view", props: { stock: "D2418" } })).not.toThrow();
  });
});
