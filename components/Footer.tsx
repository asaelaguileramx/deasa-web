"use client";
import Link from "next/link";
import { useT } from "@/lib/i18n/context";
import { siteConfig, telHref } from "@/lib/config";
import { DISCLAIMERS } from "@/lib/disclaimers";

export function Footer() {
  const t = useT();
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <Link href="/" className="brand" aria-label="DEASA home">
            DEASA<span className="dot" aria-hidden />
          </Link>
          <p className="footer-tag">{siteConfig.name}</p>
          <p className="footer-line">{siteConfig.contact.address}</p>
          <p className="footer-line">
            <a href={telHref()}>{siteConfig.contact.phoneDisplay}</a>
          </p>
          <p className="footer-line">{siteConfig.contact.hours}</p>
        </div>
        <nav className="footer-nav" aria-label="Footer">
          <Link href="/inventory">{t("nav.inventory")}</Link>
          <Link href="/financing">{t("nav.financing")}</Link>
          <Link href="/trade-in">{t("nav.trade")}</Link>
          <Link href="/sell-your-car">{t("nav.sell")}</Link>
          <Link href="/about">{t("nav.about")}</Link>
          <Link href="/contact">{t("nav.contact")}</Link>
        </nav>
      </div>
      <div className="container footer-legal">
        <p className="footer-legal-h">{t("legal.disclosuresTitle")}</p>
        <p>{DISCLAIMERS.financing}</p>
        <p>{DISCLAIMERS.pricingErrors}</p>
        <p>{DISCLAIMERS.credit}</p>
        <p className="footer-copy">© {year} {siteConfig.name} · {siteConfig.contact.address}</p>
      </div>
    </footer>
  );
}
