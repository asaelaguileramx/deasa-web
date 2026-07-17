"use client";
import { useT } from "@/lib/i18n/context";
import { Container, Readout, Disclaimer } from "@/components/ui/primitives";
import { TradeInForm } from "@/components/forms/TradeInForm";

export function TradeContent() {
  const t = useT();
  return (
    <section className="section" style={{ paddingTop: 44 }}>
      <Container>
        <div className="sec-h"><Readout>{t("nav.trade")}</Readout><h2>{t("trade.title")}</h2><p>{t("trade.sub")}</p></div>
        <TradeInForm />
        <div style={{ marginTop: 22 }}><Disclaimer id="tradeEstimate" /></div>
      </Container>
    </section>
  );
}
