"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useI18n, useT } from "@/lib/i18n/context";
import { useAnalytics } from "@/lib/analytics/context";
import { usePreferences } from "@/lib/preferences/context";
import { telHref, smsHref, whatsappHref, FEATURES, channelPriority } from "@/lib/config";
import { money, miles } from "@/lib/payment";
import { priceBreakdown } from "@/lib/pricing";
import { Button, Disclaimer, Readout } from "./ui/primitives";
import { VehicleGallery } from "./VehicleGallery";
import { PaymentCalculator } from "./PaymentCalculator";
import { TestDriveForm } from "./forms/TestDriveForm";
import { VehicleCard } from "./VehicleCard";
import type { Vehicle } from "@/lib/inventory/types";

export function VdpContent({ v, similar }: { v: Vehicle; similar: Vehicle[] }) {
  const t = useT();
  const { locale } = useI18n();
  const track = useAnalytics();
  const prefs = usePreferences();
  const price = v.salePrice ?? v.price;
  const [est, setEst] = useState<number | null>(null);
  const bd = priceBreakdown(price);

  useEffect(() => {
    track("vdp_view", { stock: v.stockNumber, model: `${v.make} ${v.model}`, price });
    // Behavioral signal: viewing a VDP records interest so DEASA can adapt later.
    prefs.recordView({ stockNumber: v.stockNumber, bodyStyle: v.bodyStyle, fuelType: v.fuelType });
  }, []); // eslint-disable-line

  const saved = prefs.isFavorite(v.stockNumber);
  const onFav = () => {
    const willSave = !saved;
    prefs.toggleFavorite(v.stockNumber);
    track(willSave ? "favorite_add" : "favorite_remove", { stock: v.stockNumber });
  };
  const historyReady = FEATURES.historyReports && !!v.historyReportUrl && v.historyReportUrl !== "#";
  const channels = channelPriority[locale];

  const applyHref = `/apply?stock=${encodeURIComponent(v.stockNumber)}`;
  const onApply = () => track("finance_cta_click", { where: "vdp", stock: v.stockNumber });

  const specs: [string, string | undefined][] = [
    [t("vdp.mileage"), `${miles(v.mileage)} mi`],
    ["Drivetrain", v.drivetrain],
    ["Engine", v.engine],
    ["Transmission", v.transmission],
    ["Fuel", v.fuelType],
    ["MPG", v.mpg],
    ["Exterior", v.exteriorColor],
    ["Interior", v.interiorColor],
  ];

  return (
    <div className="vdp">
      <div className="container">
        <nav className="crumb" aria-label="Breadcrumb">
          <Link href="/inventory">{t("nav.inventory")}</Link> <span>/</span> <span>{v.year} {v.make} {v.model}</span>
        </nav>

        <div className="vdp-grid">
          <div className="vdp-main">
            <VehicleGallery photos={v.photos} stock={v.stockNumber} />

            <section className="vdp-block">
              <Readout>{t("vdp.specs")}</Readout>
              <div className="spec-grid">
                {specs.filter(([, val]) => val).map(([k, val]) => (
                  <div className="spec" key={k}><div className="spec-k">{k}</div><div className="spec-v">{val}</div></div>
                ))}
                <div className="spec"><div className="spec-k">{t("vdp.stock")}</div><div className="spec-v">{v.stockNumber}</div></div>
              </div>
            </section>

            <section className="vdp-block">
              <Readout>{t("vdp.breakdownTitle")}</Readout>
              <div className="brk">
                <div className="brk-row"><span>{t("vdp.bd.price")}</span><span className="brk-r">{money(bd.price)}</span></div>
                <div className="brk-row"><span>{t("vdp.bd.tax")} {bd.estimated && <em className="brk-est">{t("vdp.bd.est")}</em>}</span><span className="brk-r">{money(bd.tax)}</span></div>
                <div className="brk-row"><span>{t("vdp.bd.reg")} {bd.estimated && <em className="brk-est">{t("vdp.bd.est")}</em>}</span><span className="brk-r">{money(bd.registration)}</span></div>
                <div className="brk-row"><span>{t("vdp.bd.doc")} {bd.estimated && <em className="brk-est">{t("vdp.bd.est")}</em>}</span><span className="brk-r">{money(bd.docFee)}</span></div>
                <div className="brk-row brk-total"><span>{t("vdp.bd.total")}</span><span className="brk-r">{money(bd.total)}</span></div>
              </div>
              <p className="brk-note">{t("vdp.bd.note")}</p>
              <Disclaimer id="taxesFees" />
            </section>

            <section className="vdp-block">
              <Readout>{t("vdp.calcTitle")}</Readout>
              <PaymentCalculator price={price} stock={v.stockNumber} onEstimate={setEst} />
            </section>

            {v.description && (
              <section className="vdp-block">
                <Readout>{t("vdp.description")}</Readout>
                <p className="vdp-desc">{v.description}</p>
              </section>
            )}

            {v.features.length > 0 && (
              <section className="vdp-block">
                <Readout>{t("vdp.features")}</Readout>
                <ul className="feat-grid">
                  {v.features.map((f) => (
                    <li key={f}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} aria-hidden><path d="M20 6L9 17l-5-5" /></svg>{f}</li>
                  ))}
                </ul>
              </section>
            )}

            <section className="vdp-block vdp-assure">
              <div>
                <Readout>{t("vdp.history")}</Readout>
                <p className="vdp-desc">
                  {historyReady ? (
                    <a href={v.historyReportUrl} target="_blank" rel="noopener noreferrer" onClick={() => track("vehicle_card_click", { stock: v.stockNumber, history: true })}>
                      {t("vdp.historyLink")} ↗
                    </a>
                  ) : (
                    <span className="pending-tag">{t("history.pending")}</span>
                  )}
                </p>
              </div>
              {v.warranty && (
                <div>
                  <Readout>{t("vdp.warranty")}</Readout>
                  <p className="vdp-desc">{v.warranty}</p>
                </div>
              )}
            </section>
          </div>

          <aside className="vdp-buy">
            <div className="buy-card">
              <h1 className="buy-title">{v.year} {v.make} {v.model}{v.trim ? ` ${v.trim}` : ""}</h1>
              <div className="buy-sub">{miles(v.mileage)} mi · {v.stockNumber}</div>
              <div className="buy-price">
                {v.salePrice ? <span className="buy-was">{money(v.price)}</span> : null}
                {money(price)}
              </div>
              {est != null && <div className="buy-est">{t("vdp.payment")} <b>{money(est)}</b>{t("inv.perMonth")}</div>}
              <div className="buy-actions">
                <Button href={applyHref} onClick={onApply} variant="primary">{t("cta.applySecurely")} →</Button>
                <TestDriveForm stock={v.stockNumber} />
                <button type="button" className={`btn btn-ghost buy-fav${saved ? " is-on" : ""}`} aria-pressed={saved} onClick={onFav}>
                  {saved ? `♥ ${t("pref.saved")}` : `♡ ${t("pref.favorite")}`}
                </button>
              </div>
              <div className="buy-contact">
                {channels.map((ch) => {
                  const cfg = {
                    call: { href: telHref(), ev: "call_click" as const, label: t("contact.call"), icon: <path d="M22 16.9v3a2 2 0 01-2.2 2 19.8 19.8 0 01-8.6-3 19.5 19.5 0 01-6-6 19.8 19.8 0 01-3-8.6A2 2 0 014.1 2h3a2 2 0 012 1.7c.1.9.3 1.8.6 2.6a2 2 0 01-.5 2.1L8 9.6a16 16 0 006 6l1.2-1.2a2 2 0 012.1-.5c.8.3 1.7.5 2.6.6a2 2 0 011.7 2z" /> },
                    text: { href: smsHref(), ev: "text_click" as const, label: t("contact.text"), icon: <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" /> },
                    whatsapp: { href: whatsappHref(), ev: "whatsapp_click" as const, label: t("contact.whatsapp"), icon: <path d="M21 11.5a8.5 8.5 0 01-12.6 7.4L3 21l2.2-5.3A8.5 8.5 0 1121 11.5z" /> },
                  }[ch];
                  const external = ch === "whatsapp";
                  return (
                    <a key={ch} href={cfg.href} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                       onClick={() => { prefs.setContactChannel(ch); track("contact_channel_set", { channel: ch }); track(cfg.ev, { where: "vdp" }); }} className="cbtn">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden>{cfg.icon}</svg>
                      <span>{cfg.label}</span>
                    </a>
                  );
                })}
              </div>
            </div>
          </aside>
        </div>

        {similar.length > 0 && (
          <section className="vdp-block">
            <Readout>{t("vdp.similar")}</Readout>
            <div className="similar-grid">
              {similar.map((s) => <VehicleCard key={s.stockNumber} v={s} />)}
            </div>
          </section>
        )}
      </div>

      {/* sticky mobile action bar */}
      <div className="vdp-sticky">
        <div className="vdp-sticky-price">
          <div className="p">{money(price)}</div>
          {est != null && <div className="m">{money(est)}{t("inv.perMonth")}</div>}
        </div>
        <a className="btn btn-ghost" href={telHref()} onClick={() => track("call_click", { where: "vdp_sticky" })}>{t("contact.call")}</a>
        <Button href={applyHref} onClick={onApply} variant="primary" className="vdp-sticky-cta">{t("cta.applySecurely")}</Button>
      </div>
    </div>
  );
}
