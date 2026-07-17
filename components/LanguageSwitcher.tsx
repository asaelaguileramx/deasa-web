"use client";
import { useI18n } from "@/lib/i18n/context";
import { LOCALES } from "@/lib/i18n";
import { useAnalytics } from "@/lib/analytics/context";

export function LanguageSwitcher() {
  const { locale, setLocale } = useI18n();
  const track = useAnalytics();
  return (
    <div className="lang" role="group" aria-label="Language">
      {LOCALES.map((l) => (
        <button
          key={l}
          type="button"
          className={l === locale ? "on" : ""}
          aria-pressed={l === locale}
          onClick={() => {
            if (l !== locale) {
              setLocale(l);
              track("language_change", { to: l });
            }
          }}
        >
          {l.toUpperCase()}
        </button>
      ))}
    </div>
  );
}
