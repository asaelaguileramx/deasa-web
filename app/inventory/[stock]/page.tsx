import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getInventoryProvider } from "@/lib/inventory";
import { VdpContent } from "@/components/VdpContent";
import { JsonLd } from "@/components/ui/primitives";
import { pageMetadata, vehicleJsonLd, breadcrumbJsonLd } from "@/lib/seo";

export async function generateStaticParams() {
  const provider = getInventoryProvider();
  const all = await provider.getAll();
  return all.map((v) => ({ stock: v.stockNumber }));
}

export async function generateMetadata({ params }: { params: { stock: string } }): Promise<Metadata> {
  const provider = getInventoryProvider();
  const v = await provider.getByStock(params.stock);
  if (!v) return { title: "Vehicle not found" };
  const title = `${v.year} ${v.make} ${v.model}${v.trim ? " " + v.trim : ""} for Sale in San Carlos, CA`;
  const price = v.salePrice ?? v.price;
  return pageMetadata({
    title,
    description: `${v.year} ${v.make} ${v.model} — ${v.mileage.toLocaleString()} miles, $${price.toLocaleString()}. Financing available at Deasa Auto Sales, San Carlos, CA. Se habla español.`,
    path: `/inventory/${v.stockNumber}`,
  });
}

export default async function VehiclePage({ params }: { params: { stock: string } }) {
  const provider = getInventoryProvider();
  const v = await provider.getByStock(params.stock);
  if (!v) notFound();
  const all = await provider.getAll();
  const similar = all.filter((x) => x.stockNumber !== v.stockNumber && x.bodyStyle === v.bodyStyle).slice(0, 3);
  return (
    <>
      <JsonLd data={vehicleJsonLd(v)} />
      <JsonLd data={breadcrumbJsonLd([
        { name: "Home", path: "/" },
        { name: "Inventory", path: "/inventory" },
        { name: `${v.year} ${v.make} ${v.model}`, path: `/inventory/${v.stockNumber}` },
      ])} />
      <VdpContent v={v} similar={similar} />
    </>
  );
}
