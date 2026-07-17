"use client";
import Link from "next/link";
import { useState } from "react";
import { useT } from "@/lib/i18n/context";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { siteConfig, telHref } from "@/lib/config";
import { useAnalytics } from "@/lib/analytics/context";

const NAV: { key: Parameters<ReturnType<typeof useT>>[0]; href: string }[] = [
  { key: "nav.inventory", href: "/inventory" },
  { key: "nav.financing", href: "/financing" },
  { key: "nav.trade", href: "/trade-in" },
  { key: "nav.sell", href: "/sell-your-car" },
  { key: "nav.about", href: "/about" },
  { key: "nav.contact", href: "/contact" },
];

export function Header() {
  const t = useT();
  const track = useAnalytics();
  const [open, setOpen] = useState(false);

  return (
    <header className="nav">
      <div className="container nav-in">
        <Link href="/" className="brand" aria-label="DEASA home" onClick={() => setOpen(false)}>
          DEASA<span className="dot" aria-hidden />
        </Link>

        <nav className="nav-links" aria-label="Primary">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href}>
              {t(n.key)}
            </Link>
          ))}
        </nav>

        <div className="nav-right">
          <LanguageSwitcher />
          <a className="nav-phone" href={telHref()} onClick={() => track("call_click", { where: "header" })}>
            {siteConfig.contact.phoneDisplay}
          </a>
          <button
            className="nav-burger"
            aria-label={open ? t("nav.close") : t("nav.menu")}
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
          >
            <span /><span /><span />
          </button>
        </div>
      </div>

      <div className={`mobile-menu ${open ? "show" : ""}`} hidden={!open}>
        <nav aria-label="Mobile">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} onClick={() => setOpen(false)}>
              {t(n.key)}
            </Link>
          ))}
        </nav>
        <a className="mobile-call btn btn-primary" href={telHref()} onClick={() => { track("call_click", { where: "mobile_menu" }); setOpen(false); }}>
          {t("contact.call")} · {siteConfig.contact.phoneDisplay}
        </a>
      </div>
    </header>
  );
}
