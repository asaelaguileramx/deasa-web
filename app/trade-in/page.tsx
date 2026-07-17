import type { Metadata } from "next";
import { TradeContent } from "@/components/pages/TradeContent";
import { pageMetadata } from "@/lib/seo";
export const metadata: Metadata = pageMetadata({
  title: "Value Your Trade-In",
  description: "Put your current vehicle toward your next car at Deasa Auto Sales in San Carlos, CA. Request a trade-in evaluation. Se habla español.",
  path: "/trade-in",
});
export default function TradePage() { return <TradeContent />; }
