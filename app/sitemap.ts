import type { MetadataRoute } from "next";
import { getInventoryProvider } from "@/lib/inventory";
import { siteConfig } from "@/lib/config";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = siteConfig.url;
  const staticPaths = ["", "/inventory", "/financing", "/sell-your-car", "/trade-in", "/about", "/contact"];
  const now = new Date();
  const staticEntries = staticPaths.map((p) => ({ url: `${base}${p}`, lastModified: now, changeFrequency: "weekly" as const, priority: p === "" ? 1 : 0.7 }));
  const vehicles = await getInventoryProvider().getAll();
  const vehicleEntries = vehicles.map((v) => ({ url: `${base}/inventory/${v.stockNumber}`, lastModified: now, changeFrequency: "daily" as const, priority: 0.8 }));
  return [...staticEntries, ...vehicleEntries];
}
