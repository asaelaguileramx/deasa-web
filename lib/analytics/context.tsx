"use client";
import { createContext, useContext, useMemo, useCallback, type ReactNode } from "react";
import type { AnalyticsEvent, AnalyticsEventName } from "./events";
import { makeAnalyticsProvider } from "./provider";
import { siteConfig } from "@/lib/config";

type TrackFn = (name: AnalyticsEventName, props?: AnalyticsEvent["props"]) => void;
const AnalyticsContext = createContext<TrackFn>(() => {});

export function AnalyticsProviderClient({ children }: { children: ReactNode }) {
  const provider = useMemo(
    () => makeAnalyticsProvider(siteConfig.analytics.provider, { ga4Id: siteConfig.analytics.ga4Id }),
    []
  );
  const track = useCallback<TrackFn>((name, props) => provider.track({ name, props }), [provider]);
  return <AnalyticsContext.Provider value={track}>{children}</AnalyticsContext.Provider>;
}

export function useAnalytics(): TrackFn {
  return useContext(AnalyticsContext);
}
