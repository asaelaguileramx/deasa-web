"use client";
import { createContext, useCallback, useContext, useEffect, useMemo, useState, useSyncExternalStore, type ReactNode } from "react";
import { createPreferenceProvider, type PreferenceProvider } from "./provider";
import type { Vehicle } from "@/lib/inventory/types";

/** Single browser instance. On the server, safeStorage() yields a memory store. */
let _client: PreferenceProvider | null = null;
function clientProvider(): PreferenceProvider {
  if (!_client) _client = createPreferenceProvider();
  return _client;
}

interface PrefsValue {
  provider: PreferenceProvider;
  /** false during SSR / first paint; true after mount. Gate localStorage-derived UI on this. */
  hydrated: boolean;
  version: number;
}
const PrefsContext = createContext<PrefsValue | null>(null);

export function PreferencesProvider({ children }: { children: ReactNode }) {
  const provider = useMemo(() => clientProvider(), []);
  const [hydrated, setHydrated] = useState(false);
  useEffect(() => setHydrated(true), []);

  const subscribe = useCallback((cb: () => void) => provider.subscribe(cb), [provider]);
  const version = useSyncExternalStore(subscribe, () => provider.meta().updatedAt, () => 0);

  return <PrefsContext.Provider value={{ provider, hydrated, version }}>{children}</PrefsContext.Provider>;
}

function usePrefsContext(): PrefsValue {
  const ctx = useContext(PrefsContext);
  if (!ctx) throw new Error("usePreferences must be used within <PreferencesProvider>");
  return ctx;
}

/** Convenience hook exposing the reactive preference surface used across the app. */
export function usePreferences() {
  const { provider, hydrated, version } = usePrefsContext();

  const isFavorite = useCallback((id: string) => hydrated && provider.isFavorite(id), [provider, hydrated, version]);
  const toggleFavorite = useCallback((id: string) => {
    if (provider.isFavorite(id)) provider.removeFavorite(id);
    else provider.addFavorite(id);
  }, [provider]);

  const recordView = useCallback((v: Pick<Vehicle, "stockNumber" | "bodyStyle" | "fuelType">) => {
    provider.addRecentlyViewed(v.stockNumber);
    if (v.bodyStyle) provider.recordBodyInterest(v.bodyStyle);
    if (v.fuelType) provider.recordFuelInterest(v.fuelType);
  }, [provider]);

  return {
    hydrated,
    provider,
    isFavorite,
    toggleFavorite,
    favorites: () => (hydrated ? provider.favorites() : []),
    recentlyViewed: () => (hydrated ? provider.recentlyViewed() : []),
    hasViewed: (id: string) => hydrated && provider.hasViewed(id),
    recordView,
    topBodyInterest: () => (hydrated ? provider.topBodyInterest() : null),
    affordability: () => (hydrated ? provider.affordability() : null),
    setAffordability: provider.setAffordability,
    contactChannel: () => (hydrated ? provider.getContactChannel() : null),
    setContactChannel: provider.setContactChannel,
    setLanguage: provider.setLanguage,
    markPrompted: provider.markPrompted,
    lastPromptedAt: () => provider.lastPromptedAt(),
    reset: provider.reset,
    meta: () => provider.meta(),
  };
}
