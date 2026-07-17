"use client";
import Link from "next/link";
import { useT } from "@/lib/i18n/context";
import { Container, Readout } from "@/components/ui/primitives";
import { ContactRail } from "@/components/ContactRail";
import { siteConfig } from "@/lib/config";

export function AboutContent() {
  const t = useT();
  return (
    <>
      <section className="hero">
        <Container>
          <Readout>{t("nav.about")}</Readout>
          <h1><span className="u">{t("about.title")}</span></h1>
          <p className="sub">{t("about.sub")}</p>
        </Container>
      </section>
      <section className="section">
        <Container>
          <div className="prose">
            {/* NOTE: founding year / ownership copy flagged for owner confirmation (see readiness checklist). */}
            <p>Deasa Auto Sales is an independent, family-owned dealership serving San Carlos and the greater San Francisco Peninsula. We focus on quality used vehicles, straightforward pricing, and financing options for a wide range of credit situations.</p>
            <p>We serve English- and Spanish-speaking customers, and we believe buying a car should feel calm and honest — not stressful. Whether you are buying your first car, rebuilding your credit, or trading in your current vehicle, we are here to help.</p>
          </div>
          <div className="hero-cta" style={{ marginTop: 26 }}>
            <Link className="btn btn-primary" href="/inventory">{t("cta.browseInventory")} →</Link>
            <Link className="btn btn-ghost" href="/financing">{t("cta.exploreFinancing")}</Link>
          </div>
        </Container>
      </section>
      <section className="section">
        <Container>
          <div className="sec-h"><Readout>{t("nav.contact")}</Readout><h2>{t("contact.talkToPerson")}</h2><p>{siteConfig.contact.address}</p></div>
          <ContactRail where="about" />
        </Container>
      </section>
    </>
  );
}
