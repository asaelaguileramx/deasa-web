import { en, type Dict, type DictKey } from "./dictionaries/en";
import { es } from "./dictionaries/es";

export type Locale = "en" | "es";
export const LOCALES: Locale[] = ["en", "es"];
export const DEFAULT_LOCALE: Locale = "en";

const dictionaries: Record<Locale, Partial<Record<DictKey, string>>> = { en, es };

/** Resolve a key for a locale, falling back to English, then to the key itself. */
export function translate(locale: Locale, key: DictKey): string {
  return (dictionaries[locale]?.[key] as string | undefined) ?? en[key] ?? (key as string);
}

export type { Dict, DictKey };
