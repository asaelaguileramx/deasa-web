"use client";
import Link from "next/link";
import { useT } from "@/lib/i18n/context";
import { useAnalytics } from "@/lib/analytics/context";
import { Container, Readout } from "@/components/ui/primitives";
import { VehicleCard } from "@/components/VehicleCard";
import { ContactRail } from "@/components/ContactRail";
import { ContinueStrip } from "@/components/ContinueStrip";
import { siteConfig } from "@/lib/config";
import type { Vehicle } from "@/lib/inventory/types";

const Check = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} aria-hidden><path d="M20 6L9 17l-5-5" /></svg>
);

export function HomeContent({ featured, all }: { featured: Vehicle[]; all: Vehicle[] }) {
  const t = useT();
  const track = useAnalytics();

  return (
    <>
      <section className="hero">
        <Container>
          <Readout>{siteConfig.shortName} · San Carlos, CA</Readout>
          <h1><span className="u">{t("home.title")}</span></h1>
          <p className="sub">{t("home.sub")}</p>
          <div className="hero-cta">
            <Link className="btn btn-primary" href="/inventory" onClick={() => track("home_inventory_click")}>{t("cta.browseInventory")} →</Link>
            <Link className="btn btn-ghost" href="/financing" onClick={() => track("home_financing_click")}>{t("cta.exploreFinancing")}</Link>
          </div>
        </Container>
      </section>

      <ContinueStrip vehicles={all} />

      <section className="section">
        <Container>
          <div className="vstrip">
            <div className="t"><div className="v"><Check />{t("home.value.quality")}</div></div>
            <div className="t"><div className="v"><Check />{t("home.value.financing")}</div></div>
            <div className="t"><div className="v"><Check />{t("home.value.bilingual")}</div></div>
            <div className="t"><div className="v"><Check />{t("home.value.local")}</div></div>
          </div>
        </Container>
      </section>

      <section className="section">
        <Container>
          <div className="sec-h"><Readout>{t("home.paths")}</Readout></div>
          <div className="paths">
            <Link className="pcard" href="/inventory" onClick={() => track("home_inventory_click", { where: "paths" })}>
              <h3>{t("cta.browseInventory")}</h3>
              <p>{t("inv.sub")}</p>
              <span className="go">{t("cta.viewDetails")} →</span>
            </Link>
            <Link className="pcard" href="/financing" onClick={() => track("home_financing_click", { where: "paths" })}>
              <h3>{t("cta.exploreFinancing")}</h3>
              <p>{t("fin.noImpact")}</p>
              <span className="go">{t("cta.checkRate")} →</span>
            </Link>
            <Link className="pcard" href="/sell-your-car" onClick={() => track("home_sell_car_click", { where: "paths" })}>
              <h3>{t("cta.sellYourCar")}</h3>
              <p>{t("sell.sub")}</p>
              <span className="go">{t("cta.requestEvaluation")} →</span>
            </Link>
          </div>
        </Container>
      </section>

      {featured.length > 0 && (
        <section className="section">
          <Container>
            <div className="sec-h" style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: 12 }}>
              <div><Readout>{t("inv.title")}</Readout></div>
              <Link className="vcard-cta" href="/inventory" onClick={() => track("home_inventory_click", { where: "featured" })}>{t("cta.browseInventory")} →</Link>
            </div>
            <div className="inv-grid">
              {featured.map((v, i) => <VehicleCard key={v.stockNumber} v={v} priority={i < 3} />)}
            </div>
          </Container>
        </section>
      )}

      <section className="section">
        <Container>
          <div className="sec-h"><Readout>{t("nav.contact")}</Readout><h2>{t("contact.talkToPerson")}</h2></div>
          <ContactRail where="home" />
        </Container>
      </section>
    </>
  );
}
