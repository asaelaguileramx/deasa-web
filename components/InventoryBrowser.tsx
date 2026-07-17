"use client";
import { useMemo, useState } from "react";
import { useT } from "@/lib/i18n/context";
import { useAnalytics } from "@/lib/analytics/context";
import { usePreferences } from "@/lib/preferences/context";
import { VehicleCard } from "./VehicleCard";
import { estimateMonthly, money } from "@/lib/payment";
import type { Vehicle } from "@/lib/inventory/types";

type Facets = { makes: string[]; models: string[]; bodyStyles: string[]; priceMax: number; mileageMax: number };
type State = "ready" | "loading" | "error";

export function InventoryBrowser({ vehicles, facets, state = "ready" }: { vehicles: Vehicle[]; facets: Facets; state?: State }) {
  const t = useT();
  const track = useAnalytics();
  const prefs = usePreferences();
  const [search, setSearch] = useState("");
  const [make, setMake] = useState("");
  const [body, setBody] = useState("");
  const [maxPrice, setMaxPrice] = useState<number | "">("");
  const [maxMiles, setMaxMiles] = useState<number | "">("");
  const [sort, setSort] = useState<Vehicle extends never ? never : string>("newest");

  const filtered = useMemo(() => {
    let out = [...vehicles];
    if (search) {
      const s = search.toLowerCase();
      out = out.filter((v) => `${v.year} ${v.make} ${v.model} ${v.trim ?? ""} ${v.bodyStyle}`.toLowerCase().includes(s));
    }
    if (make) out = out.filter((v) => v.make === make);
    if (body) out = out.filter((v) => v.bodyStyle === body);
    if (maxPrice !== "") out = out.filter((v) => (v.salePrice ?? v.price) <= maxPrice);
    if (maxMiles !== "") out = out.filter((v) => v.mileage <= maxMiles);
    switch (sort) {
      case "price_asc": out.sort((a, b) => (a.salePrice ?? a.price) - (b.salePrice ?? b.price)); break;
      case "price_desc": out.sort((a, b) => (b.salePrice ?? b.price) - (a.salePrice ?? a.price)); break;
      case "miles_asc": out.sort((a, b) => a.mileage - b.mileage); break;
      case "year_desc": out.sort((a, b) => b.year - a.year); break;
    }
    return out;
  }, [vehicles, search, make, body, maxPrice, maxMiles, sort]);

  // "DEASA adapts": gently float the customer's interest to the front. Never hides
  // anything; only reorders, and only when the customer hasn't chosen a sort.
  const top = prefs.topBodyInterest();
  const recent = prefs.recentlyViewed();
  const aff = prefs.affordability();
  let list = filtered;
  let personalNote: string | null = null;
  if (sort === "newest" && prefs.hydrated && (top || recent.length)) {
    const score = (v: Vehicle) => {
      let s = 0;
      const price = v.salePrice ?? v.price;
      if (top && v.bodyStyle === top) s += 2;
      const ri = recent.indexOf(v.stockNumber);
      if (ri > -1) s += (recent.length - ri) * 0.4;
      if (aff?.type === "monthly" && aff.value && estimateMonthly(price, 3000, 60) <= aff.value * 1.06) s += 1.2;
      if (aff?.type === "budget" && aff.value && price <= aff.value * 1.03) s += 1.2;
      return s;
    };
    if (filtered.some((v) => score(v) > 0)) {
      list = [...filtered].sort((a, b) => score(b) - score(a));
      personalNote = top ? `${t("pref.reorderedForYou")} · ${t("pref.basedOnInterest")} ${top}` : t("pref.reorderedForYou");
    }
  }

  const activeFilters = [
    make && { k: "make", label: make, clear: () => setMake("") },
    body && { k: "body", label: body, clear: () => setBody("") },
    maxPrice !== "" && { k: "price", label: `≤ ${money(Number(maxPrice))}`, clear: () => setMaxPrice("") },
    maxMiles !== "" && { k: "miles", label: `≤ ${Number(maxMiles).toLocaleString()} mi`, clear: () => setMaxMiles("") },
    search && { k: "search", label: `“${search}”`, clear: () => setSearch("") },
  ].filter(Boolean) as { k: string; label: string; clear: () => void }[];

  const clearAll = () => { setSearch(""); setMake(""); setBody(""); setMaxPrice(""); setMaxMiles(""); };
  const onFilter = (name: string, value: string) => track("inventory_filter_change", { filter: name, value });

  return (
    <div className="inv">
      <div className="inv-controls">
        <div className="inv-search">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden><circle cx="11" cy="11" r="7" /><path d="M21 21l-4.3-4.3" /></svg>
          <input
            type="search"
            placeholder={t("inv.search")}
            value={search}
            aria-label={t("inv.search")}
            onChange={(e) => setSearch(e.target.value)}
            onBlur={(e) => e.target.value && track("inventory_search", { q: e.target.value })}
          />
        </div>
        <div className="inv-selects">
          <label className="sr-only" htmlFor="f-make">{t("inv.filter.make")}</label>
          <select id="f-make" value={make} onChange={(e) => { setMake(e.target.value); onFilter("make", e.target.value); }}>
            <option value="">{t("inv.filter.make")}: {t("inv.filter.any")}</option>
            {facets.makes.map((m) => <option key={m} value={m}>{m}</option>)}
          </select>
          <label className="sr-only" htmlFor="f-body">{t("inv.filter.body")}</label>
          <select id="f-body" value={body} onChange={(e) => { setBody(e.target.value); onFilter("body", e.target.value); }}>
            <option value="">{t("inv.filter.body")}: {t("inv.filter.any")}</option>
            {facets.bodyStyles.map((b) => <option key={b} value={b}>{b}</option>)}
          </select>
          <label className="sr-only" htmlFor="f-price">{t("inv.filter.price")}</label>
          <select id="f-price" value={maxPrice} onChange={(e) => { const v = e.target.value ? Number(e.target.value) : ""; setMaxPrice(v); onFilter("maxPrice", e.target.value); }}>
            <option value="">{t("inv.filter.price")}</option>
            {[15000, 20000, 25000, 30000, 35000].map((p) => <option key={p} value={p}>≤ {money(p)}</option>)}
          </select>
          <label className="sr-only" htmlFor="f-miles">{t("inv.filter.mileage")}</label>
          <select id="f-miles" value={maxMiles} onChange={(e) => { const v = e.target.value ? Number(e.target.value) : ""; setMaxMiles(v); onFilter("maxMileage", e.target.value); }}>
            <option value="">{t("inv.filter.mileage")}</option>
            {[30000, 45000, 60000, 80000].map((m) => <option key={m} value={m}>≤ {m.toLocaleString()} mi</option>)}
          </select>
          <label className="sr-only" htmlFor="f-sort">{t("inv.sort")}</label>
          <select id="f-sort" value={sort} onChange={(e) => { setSort(e.target.value); onFilter("sort", e.target.value); }}>
            <option value="newest">{t("inv.sort.newest")}</option>
            <option value="price_asc">{t("inv.sort.price_asc")}</option>
            <option value="price_desc">{t("inv.sort.price_desc")}</option>
            <option value="miles_asc">{t("inv.sort.miles_asc")}</option>
            <option value="year_desc">{t("inv.sort.year_desc")}</option>
          </select>
        </div>
      </div>

      <div className="inv-summary">
        <span className="inv-count">{state === "ready" ? `${list.length} ${t("inv.results")}` : "\u00A0"}</span>
        {personalNote && <span className="inv-foryou">✦ {personalNote}</span>}
        {activeFilters.length > 0 && (
          <div className="inv-chips">
            {activeFilters.map((f) => (
              <button key={f.k} className="chip" onClick={f.clear}>{f.label} ✕</button>
            ))}
            <button className="chip chip-clear" onClick={clearAll}>{t("inv.clearAll")}</button>
          </div>
        )}
      </div>

      {state === "loading" && (
        <div className="inv-grid" aria-busy>
          {Array.from({ length: 6 }).map((_, i) => <div key={i} className="vcard vcard--skeleton" />)}
        </div>
      )}

      {state === "error" && (
        <div className="inv-state">
          <h2>{t("inv.error.h")}</h2>
          <p>{t("inv.error.p")}</p>
        </div>
      )}

      {state === "ready" && list.length === 0 && (
        <div className="inv-state">
          <h2>{t("inv.empty.h")}</h2>
          <p>{t("inv.empty.p")}</p>
          <button className="btn btn-ghost" onClick={clearAll}>{t("inv.clearAll")}</button>
        </div>
      )}

      {state === "ready" && list.length > 0 && (
        <div className="inv-grid">
          {list.map((v, i) => <VehicleCard key={v.stockNumber} v={v} priority={i < 3} />)}
        </div>
      )}
    </div>
  );
}
