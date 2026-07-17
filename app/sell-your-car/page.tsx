import type { Metadata } from "next";
import { SellContent } from "@/components/pages/SellContent";
import { pageMetadata } from "@/lib/seo";
export const metadata: Metadata = pageMetadata({
  title: "Sell Us Your Car",
  description: "Get a real, no-obligation offer for your car from Deasa Auto Sales in San Carlos, CA. Quick and simple. Se habla español.",
  path: "/sell-your-car",
});
export default function SellPage() { return <SellContent />; }
