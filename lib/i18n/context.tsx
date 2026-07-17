"use client";
import { createContext, useContext, useState, useCallback, type ReactNode } from "react";
import { DEFAULT_LOCALE, translate, type Locale, type DictKey } from "./index";

interface I18nValue {
  locale: Locale;
  setLocale: (l: Locale) => void;
  t: (key: DictKey) => string;
}
const I18nContext = createContext<I18nValue>({
  locale: DEFAULT_LOCALE,
  setLocale: () => {},
  t: (k) => translate(DEFAULT_LOCALE, k),
});

export function I18nProvider({ children, initial = DEFAULT_LOCALE }: { children: ReactNode; initial?: Locale }) {
  const [locale, setLocaleState] = useState<Locale>(initial);
  const setLocale = useCallback((l: Locale) => {
    setLocaleState(l);
    try {
      document.cookie = `deasa_locale=${l};path=/;max-age=31536000;samesite=lax`;
      document.documentElement.lang = l;
    } catch {}
  }, []);
  const t = useCallback((key: DictKey) => translate(locale, key), [locale]);
  return <I18nContext.Provider value={{ locale, setLocale, t }}>{children}</I18nContext.Provider>;
}

export const useI18n = () => useContext(I18nContext);
export const useT = () => useContext(I18nContext).t;
