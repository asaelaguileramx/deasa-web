import type { Metadata } from "next";
import { getInventoryProvider } from "@/lib/inventory";
import { InventoryBrowser } from "@/components/InventoryBrowser";
import { Container, Readout, JsonLd } from "@/components/ui/primitives";
import { pageMetadata, breadcrumbJsonLd } from "@/lib/seo";
import { en } from "@/lib/i18n/dictionaries/en";

export const metadata: Metadata = pageMetadata({
  title: "Used Car Inventory",
  description: "Browse our current inventory of quality used cars, SUVs, trucks, hybrids and EVs in San Carlos, CA. Financing available. Se habla español.",
  path: "/inventory",
});

export default async function InventoryPage() {
  const provider = getInventoryProvider();
  const [vehicles, facets] = await Promise.all([provider.getAll(), provider.facets()]);
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Inventory", path: "/inventory" }])} />
      <section className="section" style={{ paddingTop: 40 }}>
        <Container>
          <div className="sec-h"><Readout>{en["inv.title"]}</Readout><p>{en["inv.sub"]}</p></div>
          <InventoryBrowser vehicles={vehicles} facets={facets} />
        </Container>
      </section>
    </>
  );
}
