/**
 * Analytics event CONTRACT. Define the shape before wiring destinations.
 * Every tracked interaction is one of these names with a typed payload.
 */
export type AnalyticsEventName =
  | "home_inventory_click"
  | "home_financing_click"
  | "home_sell_car_click"
  | "inventory_search"
  | "inventory_filter_change"
  | "vehicle_card_click"
  | "vdp_view"
  | "vdp_gallery_interaction"
  | "payment_calculator_start"
  | "payment_calculator_complete"
  | "finance_cta_click"
  | "dealercenter_application_redirect"
  | "call_click"
  | "text_click"
  | "whatsapp_click"
  | "test_drive_start"
  | "test_drive_submit"
  | "sell_car_start"
  | "sell_car_submit"
  | "trade_in_start"
  | "trade_in_submit"
  | "language_change"
  | "favorite_add"
  | "favorite_remove"
  | "recently_viewed_click"
  | "breakdown_open"
  | "affordability_prompt_shown"
  | "affordability_pref_set"
  | "affordability_prompt_dismissed"
  | "preferences_reset"
  | "favorites_cleared"
  | "contact_channel_set";

export interface AnalyticsEvent {
  name: AnalyticsEventName;
  /** Non-sensitive contextual data only. Never PII, never financial data. */
  props?: Record<string, string | number | boolean | undefined>;
}

/** The full contract, for docs/tests and to keep destinations honest. */
export const ANALYTICS_EVENTS: AnalyticsEventName[] = [
  "home_inventory_click", "home_financing_click", "home_sell_car_click",
  "inventory_search", "inventory_filter_change", "vehicle_card_click",
  "vdp_view", "vdp_gallery_interaction", "payment_calculator_start",
  "payment_calculator_complete", "finance_cta_click", "dealercenter_application_redirect",
  "call_click", "text_click", "whatsapp_click", "test_drive_start", "test_drive_submit",
  "sell_car_start", "sell_car_submit", "trade_in_start", "trade_in_submit", "language_change",
  "favorite_add", "favorite_remove", "recently_viewed_click", "breakdown_open", "affordability_prompt_shown", "affordability_pref_set", "affordability_prompt_dismissed", "preferences_reset", "favorites_cleared", "contact_channel_set",
];
