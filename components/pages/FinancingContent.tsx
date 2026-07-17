"use client";
import Link from "next/link";
import { useT } from "@/lib/i18n/context";
import { useAnalytics } from "@/lib/analytics/context";
import { Container, Readout, Disclaimer } from "@/components/ui/primitives";
import { ContactRail } from "@/components/ContactRail";

export function FinancingContent() {
  const t = useT();
  const track = useAnalytics();
  const steps = [
    { n: "01", h: t("fin.step1.h"), p: t("fin.step1.p") },
    { n: "02", h: t("fin.step2.h"), p: t("fin.step2.p") },
    { n: "03", h: t("fin.step3.h"), p: t("fin.step3.p") },
    { n: "04", h: t("fin.step4.h"), p: t("fin.step4.p") },
  ];
  return (
    <>
      <section className="hero">
        <Container>
          <Readout>{t("fin.eyebrow")}</Readout>
          <h1><span className="u">{t("fin.title")}</span></h1>
          <p className="sub">{t("fin.sub")}</p>
          <div className="noimpact">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden><path d="M12 2l7 4v6c0 5-3.5 8-7 10-3.5-2-7-5-7-10V6z" /><path d="M9 12l2 2 4-4" /></svg>
            <span>{t("fin.noImpact")}</span>
          </div>
          <div className="fin-chips">
            <span className="fin-chip">{t("fin.available")}</span>
            <span className="fin-chip">{t("fin.allCredit")}</span>
            <span className="fin-chip">{t("fin.firstTime")}</span>
            <span className="fin-chip">{t("fin.itin")}</span>
          </div>
          <div className="hero-cta" style={{ marginTop: 28 }}>
            <Link className="btn btn-primary" href="/apply" onClick={() => track("finance_cta_click", { where: "financing_hero" })}>{t("cta.continueSecure")} →</Link>
            <Link className="btn btn-ghost" href="/inventory">{t("cta.browseInventory")}</Link>
          </div>
        </Container>
      </section>

      <section className="section">
        <Container>
          <div className="sec-h"><Readout>{t("nav.financing")}</Readout></div>
          <div className="fin-steps">
            {steps.map((s) => (
              <div className="fin-step" key={s.n}><div className="n">{s.n}</div><h3>{s.h}</h3><p>{s.p}</p></div>
            ))}
          </div>
          <div style={{ marginTop: 26 }}>
            <Disclaimer id="financing" />
            <Disclaimer id="lenderApproval" />
          </div>
        </Container>
      </section>

      <section className="section">
        <Container>
          <div className="sec-h"><Readout>{t("nav.contact")}</Readout><h2>{t("contact.talkToPerson")}</h2></div>
          <ContactRail where="financing" />
        </Container>
      </section>
    </>
  );
}
