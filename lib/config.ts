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
