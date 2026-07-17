"use client";
import Link from "next/link";
import { useT } from "@/lib/i18n/context";
import { useAnalytics } from "@/lib/analytics/context";
import { VehicleImage } from "./ui/VehicleImage";
import { estimateMonthly, money, miles } from "@/lib/payment";
import type { Vehicle } from "@/lib/inventory/types";

export function VehicleCard({ v, priority = false }: { v: Vehicle; priority?: boolean }) {
  const t = useT();
  const track = useAnalytics();
  const price = v.salePrice ?? v.price;
  const est = estimateMonthly(price, 3000, 60);
  const href = `/inventory/${v.stockNumber}`;

  return (
    <article className="vcard">
      <Link href={href} className="vcard-media" onClick={() => track("vehicle_card_click", { stock: v.stockNumber, model: `${v.make} ${v.model}` })}>
        <VehicleImage photo={v.photos[0]} priority={priority} sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" />
        {v.salePrice ? <span className="vcard-flag">Sale</span> : null}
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
          <div className="vcard-est">{t("inv.estPayment")} {money(est)}<span>{t("inv.perMonth")}</span></div>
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
