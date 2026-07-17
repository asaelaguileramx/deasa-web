"use client";
import { useT } from "@/lib/i18n/context";
import { useAnalytics } from "@/lib/analytics/context";
import { Container, Readout } from "@/components/ui/primitives";
import { ContactRail } from "@/components/ContactRail";
import { siteConfig, telHref } from "@/lib/config";

export function ContactContent() {
  const t = useT();
  const track = useAnalytics();
  return (
    <section className="section" style={{ paddingTop: 44 }}>
      <Container>
        <div className="sec-h"><Readout>{t("nav.contact")}</Readout><h2>{t("contact.title")}</h2></div>
        <ContactRail where="contact" />
        <div className="contact-grid" style={{ marginTop: 22 }}>
          <div className="contact-card">
            <div className="k">{t("contact.address")}</div>
            <a className="v" href={siteConfig.contact.mapUrl} target="_blank" rel="noopener noreferrer" onClick={() => track("call_click", { where: "contact_map" })}>{siteConfig.contact.address}</a>
            <div style={{ marginTop: 12 }}>
              <a className="btn btn-ghost" href={siteConfig.contact.mapUrl} target="_blank" rel="noopener noreferrer">{t("cta.getDirections")} →</a>
            </div>
          </div>
          <div className="contact-card">
            <div className="k">{t("contact.hours")}</div>
            <div className="v">{siteConfig.contact.hours}</div>
            <div style={{ marginTop: 12 }}>
              <a className="btn btn-primary" href={telHref()} onClick={() => track("call_click", { where: "contact_hours" })}>{t("contact.call")} · {siteConfig.contact.phoneDisplay}</a>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
