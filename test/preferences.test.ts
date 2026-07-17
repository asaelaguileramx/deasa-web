import { describe, it, expect } from "vitest";
import { createPreferenceProvider, memoryStorage, isBlocked } from "@/lib/preferences/provider";

const ctx = (start = 1_700_000_000_000) => {
  let t = start;
  return { now: () => t, tick: (ms: number) => { t += ms; }, storage: memoryStorage() };
};

describe("PreferenceProvider — non-sensitive persistence only", () => {
  it("blocks regulated keys via denylist", () => {
    expect(isBlocked("customer_ITIN_number")).toBe(true);
    expect(isBlocked("ssn")).toBe(true);
    expect(isBlocked("creditScore")).toBe(true);
    expect(isBlocked("bodyStyle")).toBe(false);
  });

  it("stores favorites with dedupe and removal", () => {
    const c = ctx();
    const p = createPreferenceProvider({ storage: c.storage, now: c.now });
    p.addFavorite("D2418"); p.addFavorite("D2418"); p.addFavorite("D2402");
    expect(p.favorites().length).toBe(2);
    p.removeFavorite("D2418");
    expect(p.isFavorite("D2418")).toBe(false);
  });

  it("keeps recently-viewed most-recent-first, deduped, capped at 12", () => {
    const c = ctx();
    const p = createPreferenceProvider({ storage: c.storage, now: c.now });
    p.addRecentlyViewed("A"); p.addRecentlyViewed("B"); p.addRecentlyViewed("A");
    expect(p.recentlyViewed()[0]).toBe("A");
    expect(p.recentlyViewed().length).toBe(2);
    for (let i = 0; i < 20; i++) p.addRecentlyViewed("V" + i);
    expect(p.recentlyViewed().length).toBe(12);
  });

  it("tallies interest and reports the top signal", () => {
    const c = ctx();
    const p = createPreferenceProvider({ storage: c.storage, now: c.now });
    p.recordBodyInterest("SUV"); p.recordBodyInterest("SUV"); p.recordBodyInterest("Sedan");
    expect(p.topBodyInterest()).toBe("SUV");
  });

  it("records affordability only when chosen; unsure carries no value", () => {
    const c = ctx();
    const p = createPreferenceProvider({ storage: c.storage, now: c.now });
    expect(p.affordability()).toBeNull();
    p.setAffordability({ type: "monthly", value: 450 });
    expect(p.affordability()?.value).toBe(450);
    p.setAffordability({ type: "unsure" });
    expect(p.meta().affordabilitySet).toBe(false);
  });

  it("persists across reloads, resets on TTL, and falls back to memory", () => {
    const c = ctx();
    const p = createPreferenceProvider({ storage: c.storage, now: c.now });
    p.addFavorite("D2418"); p.setLanguage("es");
    const reload = createPreferenceProvider({ storage: c.storage, now: c.now });
    expect(reload.isFavorite("D2418")).toBe(true);
    expect(reload.getLanguage()).toBe("es");

    c.tick(91 * 86_400_000);
    const stale = createPreferenceProvider({ storage: c.storage, now: c.now });
    expect(stale.favorites().length).toBe(0);

    const throwing = { getItem() { throw new Error("x"); }, setItem() { throw new Error("x"); }, removeItem() {} };
    const fallback = createPreferenceProvider({ storage: throwing, now: () => 1 });
    fallback.addFavorite("Z");
    expect(fallback.isFavorite("Z")).toBe(true);
    expect(fallback.meta().persistent).toBe(false);
  });

  it("resets everything", () => {
    const c = ctx();
    const p = createPreferenceProvider({ storage: c.storage, now: c.now });
    p.addFavorite("X"); p.setLanguage("es"); p.setAffordability({ type: "cash" });
    p.reset();
    expect(p.favorites().length).toBe(0);
    expect(p.getLanguage()).toBeNull();
    expect(p.affordability()).toBeNull();
  });
});
