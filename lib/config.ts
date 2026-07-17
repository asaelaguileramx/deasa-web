/** All external/config values come from env so nothing is hard-coded in components. */
const clean = (v: string | undefined, d = "") => (v ?? d).trim();

export const siteConfig = {
  name: "Deasa Auto Sales LLC",
  shortName: "DEASA",
  url: clean(process.env.NEXT_PUBLIC_SITE_URL, "https://staging.deasaautosales.com").replace(/\/$/, ""),
  contact: {
    phoneDisplay: clean(process.env.NEXT_PUBLIC_PHONE, "650-216-8391"),
    phoneE164: clean(process.env.NEXT_PUBLIC_PHONE_E164, "+16502168391"),
    whatsapp: clean(process.env.NEXT_PUBLIC_WHATSAPP, "+16502168391"),
    address: clean(process.env.NEXT_PUBLIC_ADDRESS, "1655 El Camino Real STE B, San Carlos, CA 94070"),
    mapUrl: clean(process.env.NEXT_PUBLIC_MAP_URL, "https://maps.google.com/?q=1655+El+Camino+Real+STE+B+San+Carlos+CA+94070"),
    hours: clean(process.env.NEXT_PUBLIC_HOURS, "Mon–Sat 9:00 AM – 7:00 PM · Sun by appointment"),
  },
  dealercenter: {
    // The custom site never collects regulated financial data — financing routes here.
    applyUrl: clean(process.env.NEXT_PUBLIC_DEALERCENTER_APPLY_URL, "https://www.deasaautosales.com/apply-online/"),
  },
  analytics: {
    provider: clean(process.env.NEXT_PUBLIC_ANALYTICS_PROVIDER, "console") as "console" | "ga4" | "meta" | "gohighlevel",
    ga4Id: clean(process.env.NEXT_PUBLIC_GA4_ID),
    metaPixelId: clean(process.env.NEXT_PUBLIC_META_PIXEL_ID),
  },
  inventoryProviderName: clean(process.env.INVENTORY_PROVIDER, "mock"),
} as const;

export const telHref = () => `tel:${siteConfig.contact.phoneE164}`;
export const smsHref = () => `sms:${siteConfig.contact.phoneE164}`;
export const whatsappHref = () => `https://wa.me/${siteConfig.contact.whatsapp.replace(/[^0-9]/g, "")}`;

/**
 * Feature flags. Keep preview-only / pending-integration surfaces gated so
 * staging never ships an unconfirmed destination as if it were live.
 */
export const FEATURES = {
  /** Inventory source: mock stays on until the real DealerCenter feed / approved temp provider lands. */
  inventoryMock: siteConfig.inventoryProviderName === "mock",
  /** Vehicle-history CTA: disabled + "Pending" until a provider and per-VIN URLs exist. */
  historyReports: clean(process.env.NEXT_PUBLIC_FEATURE_HISTORY, "off") === "on",
  /** Reviews / delivery social proof: hidden until real Google/API data is wired. */
  socialProof: clean(process.env.NEXT_PUBLIC_FEATURE_SOCIAL_PROOF, "off") === "on",
  /** Where sell/trade/test-drive submissions go. "local" = staging mock endpoints. */
  submissionMode: clean(process.env.SUBMISSION_MODE, "local") as "local" | "webhook" | "email" | "dealercenter",
} as const;

/**
 * Contact-channel priority by language. Both languages expose ALL channels;
 * this only controls which is surfaced first. Not a statement about the customer.
 */
export const channelPriority: Record<"en" | "es", ("text" | "call" | "whatsapp")[]> = {
  en: ["text", "call", "whatsapp"],
  es: ["whatsapp", "call", "text"],
};

/**
 * Business stats shown as trust signals. UNCONFIRMED values must not ship as
 * fact — each carries `confirmed:false` so staging can label them until the
 * owner verifies. Do not invent final values here.
 */
export const businessStats = {
  googleRating: { value: clean(process.env.NEXT_PUBLIC_GOOGLE_RATING, "4.8"), confirmed: false },
  servingSince: { value: clean(process.env.NEXT_PUBLIC_SERVING_SINCE, "2021"), confirmed: false },
  inspection: { value: clean(process.env.NEXT_PUBLIC_INSPECTION_CLAIM, "Multi-point inspected"), confirmed: false },
} as const;
