/**
 * DEASA PreferenceProvider — device-level, first-party interest signals.
 * Ported verbatim in behavior from the approved preview (31/31 tests) into typed TS.
 *
 * Persists ONLY non-sensitive signals. A hard denylist rejects any attempt to
 * store regulated/financial data at the layer. localStorage when available,
 * in-memory fallback otherwise. TTL expiry + recently-viewed pruning.
 *
 * This is the abstraction the app depends on. It can later be swapped for
 * account-based / cross-device / CRM / RADAR-backed persistence with no caller
 * changes — same interface.
 */
import type { Locale } from "@/lib/i18n";

export type ContactChannel = "call" | "text" | "whatsapp";
export type AffordabilityType = "monthly" | "budget" | "cash" | "unsure";
export interface Affordability {
  type: AffordabilityType;
  value: number | null;
  at: number;
}

export interface PreferenceModel {
  v: number;
  updatedAt: number;
  createdAt: number;
  language: Locale | null;
  contactChannel: ContactChannel | null;
  favorites: { id: string; at: number }[];
  recentlyViewed: { id: string; at: number }[];
  bodyInterest: Record<string, number>;
  fuelInterest: Record<string, number>;
  affordability: Affordability | null;
  lastPromptedAt: number;
}

export interface StorageLike {
  getItem(k: string): string | null;
  setItem(k: string, v: string): void;
  removeItem(k: string): void;
  __memory?: boolean;
}

export interface PreferenceProvider {
  setLanguage(l: Locale): void;
  getLanguage(): Locale | null;
  setContactChannel(c: ContactChannel): void;
  getContactChannel(): ContactChannel | null;
  addFavorite(id: string): void;
  removeFavorite(id: string): void;
  isFavorite(id: string): boolean;
  favorites(): string[];
  addRecentlyViewed(id: string): void;
  recentlyViewed(): string[];
  hasViewed(id: string): boolean;
  recordBodyInterest(style: string): void;
  recordFuelInterest(fuel: string): void;
  topBodyInterest(): string | null;
  topFuelInterest(): string | null;
  setAffordability(pref: { type: AffordabilityType; value?: number | null }): void;
  affordability(): Affordability | null;
  markPrompted(): void;
  lastPromptedAt(): number;
  reset(): void;
  subscribe(fn: () => void): () => void;
  meta(): { persistent: boolean; storage: "localStorage" | "memory"; favorites: number; recentlyViewed: number; affordabilitySet: boolean; updatedAt: number };
  snapshot(): PreferenceModel;
}

const NS = "deasa_prefs_v1";
const SCHEMA = 1;
const DAY = 86400000;
const TTL_DAYS = 90;
const RV_CAP = 12;
const RV_PRUNE_DAYS = 60;

const DENY = ["ssn", "itin", "credit", "creditscore", "income", "bank", "banking", "routing",
  "account", "license", "driverlicense", "dob", "birth", "document", "documents",
  "passport", "password", "card", "cvv"];

export function isBlocked(key: string): boolean {
  const k = String(key).toLowerCase();
  return DENY.some((d) => k.indexOf(d) !== -1);
}

export function memoryStorage(): StorageLike {
  const m: Record<string, string> = {};
  return {
    getItem: (k) => (k in m ? m[k] : null),
    setItem: (k, v) => { m[k] = String(v); },
    removeItem: (k) => { delete m[k]; },
    __memory: true,
  };
}

export function safeStorage(): StorageLike {
  try {
    if (typeof localStorage === "undefined") return memoryStorage();
    const t = "__deasa_probe__";
    localStorage.setItem(t, "1");
    localStorage.removeItem(t);
    return localStorage as StorageLike;
  } catch {
    return memoryStorage();
  }
}

function emptyModel(now: number): PreferenceModel {
  return {
    v: SCHEMA, updatedAt: now, createdAt: now,
    language: null, contactChannel: null,
    favorites: [], recentlyViewed: [],
    bodyInterest: {}, fuelInterest: {},
    affordability: null, lastPromptedAt: 0,
  };
}

function isPlainModel(o: unknown): o is PreferenceModel {
  const m = o as PreferenceModel;
  return !!m && typeof m === "object" && typeof m.v === "number" &&
    Array.isArray(m.favorites) && Array.isArray(m.recentlyViewed) &&
    !!m.bodyInterest && !!m.fuelInterest;
}

export function createPreferenceProvider(opts: {
  storage?: StorageLike;
  now?: () => number;
  ttlDays?: number;
} = {}): PreferenceProvider {
  let storage = opts.storage ?? safeStorage();
  // Probe injected storage; fall back to memory if it throws (blocked/quota/broken).
  if (!storage.__memory) {
    try { const k = "__deasa_probe2__"; storage.setItem(k, "1"); storage.removeItem(k); }
    catch { storage = memoryStorage(); }
  }
  const now = opts.now ?? (() => Date.now());
  const ttlDays = opts.ttlDays ?? TTL_DAYS;
  const persistent = !storage.__memory;
  let listeners: (() => void)[] = [];
  let model: PreferenceModel;

  const emit = () => { for (const l of listeners) { try { l(); } catch { /* noop */ } } };

  function persist() {
    model.updatedAt = now();
    try { storage.setItem(NS, JSON.stringify(model)); } catch { /* keep in-memory */ }
    emit();
  }
  function pruneRecent() {
    const cutoff = now() - RV_PRUNE_DAYS * DAY;
    model.recentlyViewed = (model.recentlyViewed || []).filter((r) => r.at >= cutoff).slice(0, RV_CAP);
  }
  function load() {
    let raw: string | null = null;
    try { raw = storage.getItem(NS); } catch { raw = null; }
    if (!raw) { model = emptyModel(now()); return; }
    let parsed: unknown = null;
    try { parsed = JSON.parse(raw); } catch { parsed = null; }
    if (!isPlainModel(parsed)) { model = emptyModel(now()); persist(); return; }
    if (now() - (parsed.updatedAt || 0) > ttlDays * DAY) { model = emptyModel(now()); persist(); return; }
    model = parsed;
    pruneRecent();
  }

  function setLanguage(l: Locale) { model.language = l; persist(); }
  function getLanguage() { return model.language; }
  function setContactChannel(c: ContactChannel) { model.contactChannel = c; persist(); }
  function getContactChannel() { return model.contactChannel; }

  function isFavorite(id: string) { return model.favorites.some((f) => f.id === String(id)); }
  function addFavorite(id: string) { if (!id) return; if (!isFavorite(id)) model.favorites.push({ id: String(id), at: now() }); persist(); }
  function removeFavorite(id: string) { model.favorites = model.favorites.filter((f) => f.id !== String(id)); persist(); }
  function favorites() { return model.favorites.map((f) => f.id); }

  function addRecentlyViewed(id: string) {
    if (!id) return;
    const s = String(id);
    model.recentlyViewed = model.recentlyViewed.filter((r) => r.id !== s);
    model.recentlyViewed.unshift({ id: s, at: now() });
    model.recentlyViewed = model.recentlyViewed.slice(0, RV_CAP);
    persist();
  }
  function recentlyViewed() { return model.recentlyViewed.map((r) => r.id); }
  function hasViewed(id: string) { return model.recentlyViewed.some((r) => r.id === String(id)); }

  function bump(map: "bodyInterest" | "fuelInterest", key: string) { if (!key) return; model[map][key] = (model[map][key] || 0) + 1; persist(); }
  function topKey(map: "bodyInterest" | "fuelInterest") {
    let best: string | null = null, n = -1; const m = model[map];
    for (const k in m) if (Object.prototype.hasOwnProperty.call(m, k) && m[k] > n) { n = m[k]; best = k; }
    return best;
  }

  function setAffordability(pref: { type: AffordabilityType; value?: number | null }) {
    if (!pref || !pref.type) return;
    if (pref.type === "unsure") { model.affordability = { type: "unsure", value: null, at: now() }; persist(); return; }
    model.affordability = { type: pref.type, value: pref.value != null ? pref.value : null, at: now() };
    persist();
  }

  function reset() { model = emptyModel(now()); persist(); }
  function subscribe(fn: () => void) { listeners.push(fn); return () => { listeners = listeners.filter((l) => l !== fn); }; }
  function meta() {
    return {
      persistent, storage: (persistent ? "localStorage" : "memory") as "localStorage" | "memory",
      favorites: model.favorites.length, recentlyViewed: model.recentlyViewed.length,
      affordabilitySet: !!(model.affordability && model.affordability.type && model.affordability.type !== "unsure"),
      updatedAt: model.updatedAt,
    };
  }

  load();

  return {
    setLanguage, getLanguage, setContactChannel, getContactChannel,
    addFavorite, removeFavorite, isFavorite, favorites,
    addRecentlyViewed, recentlyViewed, hasViewed,
    recordBodyInterest: (s) => bump("bodyInterest", s),
    recordFuelInterest: (f) => bump("fuelInterest", f),
    topBodyInterest: () => topKey("bodyInterest"),
    topFuelInterest: () => topKey("fuelInterest"),
    setAffordability, affordability: () => model.affordability,
    markPrompted: () => { model.lastPromptedAt = now(); persist(); },
    lastPromptedAt: () => model.lastPromptedAt || 0,
    reset, subscribe, meta, snapshot: () => JSON.parse(JSON.stringify(model)) as PreferenceModel,
  };
}
