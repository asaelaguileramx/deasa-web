"use client";
import type { ReactNode } from "react";
import { I18nProvider } from "@/lib/i18n/context";
import { AnalyticsProviderClient } from "@/lib/analytics/context";
import { PreferencesProvider } from "@/lib/preferences/context";
import type { Locale } from "@/lib/i18n";

export function Providers({ children, locale }: { children: ReactNode; locale: Locale }) {
  return (
    <I18nProvider initial={locale}>
      <AnalyticsProviderClient>
        <PreferencesProvider>{children}</PreferencesProvider>
      </AnalyticsProviderClient>
    </I18nProvider>
  );
}
