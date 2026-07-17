"use client";
import { useSearchParams } from "next/navigation";
import { useT } from "@/lib/i18n/context";
import { useAnalytics } from "@/lib/analytics/context";
import { Container } from "@/components/ui/primitives";
import { siteConfig } from "@/lib/config";

export function ApplyContent() {
  const t = useT();
  const track = useAnalytics();
  const params = useSearchParams();
  const stock = params.get("stock") ?? undefined;

  const go = () => {
    track("dealercenter_application_redirect", { stock: stock ?? "none" });
    window.location.href = siteConfig.dealercenter.applyUrl;
  };

  return (
    <Container>
      <div className="apply-wrap">
        <div className="apply-shield" aria-hidden>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}><path d="M12 2l7 4v6c0 5-3.5 8-7 10-3.5-2-7-5-7-10V6z" /><path d="M9 12l2 2 4-4" /></svg>
        </div>
        <h1>{t("apply.title")}</h1>
        <p>{t("apply.copy")}</p>
        <button className="btn btn-primary" onClick={go}>{t("cta.continueSecure")} →</button>
        <p className="apply-reassure">{t("apply.reassure")}</p>
      </div>
    </Container>
  );
}
