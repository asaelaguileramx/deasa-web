import type { Metadata } from "next";
import { siteConfig } from "./config";
import type { Vehicle } from "./inventory/types";

const base = siteConfig.url;

export function pageMetadata(opts: {
  title: string;
  description: string;
  path: string;
  images?: string[];
}): Metadata {
  const url = `${base}${opts.path}`;
  return {
    title: opts.title,
    description: opts.description,
    alternates: { canonical: url },
    openGraph: {
      title: opts.title,
      description: opts.description,
      url,
      siteName: siteConfig.name,
      type: "website",
      locale: "en_US",
    },
    twitter: { card: "summary_large_image", title: opts.title, description: opts.description },
  };
}

export function autoDealerJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "AutoDealer",
    name: siteConfig.name,
    url: base,
    telephone: siteConfig.contact.phoneE164,
    address: {
      "@type": "PostalAddress",
      streetAddress: "1655 El Camino Real STE B",
      addressLocality: "San Carlos",
      addressRegion: "CA",
      postalCode: "94070",
      addressCountry: "US",
    },
    areaServed: "San Francisco Bay Area",
    priceRange: "$$",
    knowsLanguage: ["en", "es"],
  };
}

export function vehicleJsonLd(v: Vehicle) {
  return {
    "@context": "https://schema.org",
    "@type": "Vehicle",
    name: `${v.year} ${v.make} ${v.model}${v.trim ? " " + v.trim : ""}`,
    vehicleIdentificationNumber: v.vin,
    sku: v.stockNumber,
    brand: { "@type": "Brand", name: v.make },
    model: v.model,
    vehicleModelDate: String(v.year),
    bodyType: v.bodyStyle,
    color: v.exteriorColor,
    vehicleInteriorColor: v.interiorColor,
    vehicleTransmission: v.transmission,
    driveWheelConfiguration: v.drivetrain,
    fuelType: v.fuelType,
    mileageFromOdometer: { "@type": "QuantitativeValue", value: v.mileage, unitCode: "SMI" },
    offers: {
      "@type": "Offer",
      priceCurrency: "USD",
      price: v.salePrice ?? v.price,
      availability: "https://schema.org/InStock",
      url: `${base}/inventory/${v.stockNumber}`,
    },
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: `${base}${it.path}`,
    })),
  };
}
