import type { AnalyticsEvent } from "./events";

/** Swap destinations (GA4 / Meta / GoHighLevel) without touching page logic. */
export interface AnalyticsProvider {
  readonly name: string;
  track(event: AnalyticsEvent): void;
}

/** Dev/staging default: log events visibly so QA can verify they fire. */
export class ConsoleAnalyticsProvider implements AnalyticsProvider {
  readonly name = "console";
  track(event: AnalyticsEvent): void {
    if (typeof console !== "undefined") {
      // eslint-disable-next-line no-console
      console.info(`%c[analytics] ${event.name}`, "color:#E0322D;font-weight:600", event.props ?? {});
    }
  }
}

/** GA4 stub — wires to gtag when NEXT_PUBLIC_GA4_ID is set and gtag is loaded. */
export class Ga4AnalyticsProvider implements AnalyticsProvider {
  readonly name = "ga4";
  constructor(private id: string) {}
  track(event: AnalyticsEvent): void {
    const g = (globalThis as unknown as { gtag?: (...a: unknown[]) => void }).gtag;
    if (g) g("event", event.name, event.props ?? {});
  }
}

/** Meta Pixel stub. */
export class MetaAnalyticsProvider implements AnalyticsProvider {
  readonly name = "meta";
  track(event: AnalyticsEvent): void {
    const f = (globalThis as unknown as { fbq?: (...a: unknown[]) => void }).fbq;
    if (f) f("trackCustom", event.name, event.props ?? {});
  }
}

export function makeAnalyticsProvider(name: string, opts: { ga4Id?: string } = {}): AnalyticsProvider {
  switch (name) {
    case "ga4": return opts.ga4Id ? new Ga4AnalyticsProvider(opts.ga4Id) : new ConsoleAnalyticsProvider();
    case "meta": return new MetaAnalyticsProvider();
    // case "gohighlevel": return new GoHighLevelAnalyticsProvider(); // future
    case "console":
    default: return new ConsoleAnalyticsProvider();
  }
}
