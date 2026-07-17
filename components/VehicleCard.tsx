"use client";
import Link from "next/link";
import { useT } from "@/lib/i18n/context";
import { useAnalytics } from "@/lib/analytics/context";
import { usePreferences } from "@/lib/preferences/context";
import { VehicleImage } from "./ui/VehicleImage";
import { estimateMonthly, money, miles } from "@/lib/payment";
import type { Vehicle } from "@/lib/inventory/types";

export function VehicleCard({ v, priority = false }: { v: Vehicle; priority?: boolean }) {
  const t = useT();
  const track = useAnalytics();
  const prefs = usePreferences();
  const price = v.salePrice ?? v.price;
  const est = estimateMonthly(price, 3000, 60);
  const href = `/inventory/${v.stockNumber}`;

  const saved = prefs.isFavorite(v.stockNumber);
  const aff = prefs.affordability();
  const fits =
    aff?.type === "monthly" && aff.value ? est <= aff.value * 1.06 :
    aff?.type === "budget" && aff.value ? price <= aff.value * 1.03 : false;

  const onFav = (e: React.MouseEvent) => {
    e.preventDefault(); e.stopPropagation();
    const willSave = !saved;
    prefs.toggleFavorite(v.stockNumber);
    track(willSave ? "favorite_add" : "favorite_remove", { stock: v.stockNumber });
  };

  return (
    <article className="vcard">
      <Link href={href} className="vcard-media" onClick={() => track("vehicle_card_click", { stock: v.stockNumber, model: `${v.make} ${v.model}` })}>
        <VehicleImage photo={v.photos[0]} priority={priority} sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" />
        {v.salePrice ? <span className="vcard-flag">Sale</span> : null}
        <button
          type="button"
          className={`vcard-fav${saved ? " is-on" : ""}`}
          aria-pressed={saved}
          aria-label={saved ? t("pref.saved") : t("pref.favorite")}
          onClick={onFav}
        >
          <svg viewBox="0 0 24 24" aria-hidden><path d="M12 21s-7.5-4.6-10-9.2C.4 8.4 2 5 5.2 5c2 0 3.3 1.1 4 2.2C9.7 6.1 11 5 13 5c3.2 0 4.8 3.4 3.2 6.8C19.5 16.4 12 21 12 21z" /></svg>
        </button>
      </Link>
      <div className="vcard-body">
        <div className="vcard-title-row">
          <h3 className="vcard-title">
            <Link href={href} onClick={() => track("vehicle_card_click", { stock: v.stockNumber })}>
              {v.year} {v.make} {v.model}{v.trim ? <span className="vcard-trim"> {v.trim}</span> : null}
            </Link>
          </h3>
        </div>
        <div className="vcard-meta">{miles(v.mileage)} mi · {v.bodyStyle}{v.drivetrain ? ` · ${v.drivetrain}` : ""}</div>
        <div className="vcard-price-row">
          <div className="vcard-price">
            {v.salePrice ? <span className="vcard-was">{money(v.price)}</span> : null}
            {money(price)}
          </div>
          {fits
            ? <span className="vcard-fits">{t("pref.fitsBudget")}</span>
            : <div className="vcard-est">{t("inv.estPayment")} {money(est)}<span>{t("inv.perMonth")}</span></div>}
        </div>
        <div className="vcard-foot">
          <span className="vcard-fin"><i className="dot-green" aria-hidden /> {t("inv.financingAvailable")}</span>
          <Link className="vcard-cta" href={href} onClick={() => track("vehicle_card_click", { stock: v.stockNumber, cta: true })}>
            {t("cta.viewDetails")} →
          </Link>
        </div>
      </div>
    </article>
  );
}
