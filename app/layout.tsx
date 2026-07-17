import type { Metadata } from "next";
import { cookies } from "next/headers";
import "./globals.css";
import { Providers } from "@/components/Providers";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/components/ui/primitives";
import { autoDealerJsonLd } from "@/lib/seo";
import { siteConfig } from "@/lib/config";
import { DEFAULT_LOCALE, type Locale } from "@/lib/i18n";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: "Used Cars in San Carlos, CA | Deasa Auto Sales LLC",
    template: "%s | Deasa Auto Sales LLC",
  },
  description:
    "Shop quality used cars, SUVs, trucks, hybrids and electric vehicles at Deasa Auto Sales LLC in San Carlos, California. Financing available. Se habla español.",
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const cookieLocale = cookies().get("deasa_locale")?.value;
  const locale: Locale = cookieLocale === "es" ? "es" : DEFAULT_LOCALE;
  return (
    <html lang={locale}>
      <body>
        <JsonLd data={autoDealerJsonLd()} />
        <Providers locale={locale}>
          <Header />
          <main id="main">{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
