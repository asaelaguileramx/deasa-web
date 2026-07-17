"use client";
import { useT } from "@/lib/i18n/context";
import { Container, Readout } from "@/components/ui/primitives";
import { SellCarForm } from "@/components/forms/SellCarForm";

export function SellContent() {
  const t = useT();
  return (
    <section className="section" style={{ paddingTop: 44 }}>
      <Container>
        <div className="sec-h"><Readout>{t("cta.sellYourCar")}</Readout><h2>{t("sell.title")}</h2><p>{t("sell.sub")}</p></div>
        <SellCarForm />
      </Container>
    </section>
  );
}
