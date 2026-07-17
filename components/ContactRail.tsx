"use client";
import { useT } from "@/lib/i18n/context";
import { useAnalytics } from "@/lib/analytics/context";
import { telHref, smsHref, whatsappHref } from "@/lib/config";

export function ContactRail({ where = "generic" }: { where?: string }) {
  const t = useT();
  const track = useAnalytics();
  return (
    <div className="contact-rail">
      <a className="cbtn" href={telHref()} onClick={() => track("call_click", { where })}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden><path d="M22 16.9v3a2 2 0 01-2.2 2 19.8 19.8 0 01-8.6-3 19.5 19.5 0 01-6-6 19.8 19.8 0 01-3-8.6A2 2 0 014.1 2h3a2 2 0 012 1.7c.1.9.3 1.8.6 2.6a2 2 0 01-.5 2.1L8 9.6a16 16 0 006 6l1.2-1.2a2 2 0 012.1-.5c.8.3 1.7.5 2.6.6a2 2 0 011.7 2z" /></svg>
        <span>{t("contact.call")}</span>
      </a>
      <a className="cbtn" href={smsHref()} onClick={() => track("text_click", { where })}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden><path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" /></svg>
        <span>{t("contact.text")}</span>
      </a>
      <a className="cbtn" href={whatsappHref()} target="_blank" rel="noopener noreferrer" onClick={() => track("whatsapp_click", { where })}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden><path d="M21 11.5a8.5 8.5 0 01-12.6 7.4L3 21l2.2-5.3A8.5 8.5 0 1121 11.5z" /></svg>
        <span>{t("contact.whatsapp")}</span>
      </a>
    </div>
  );
}
