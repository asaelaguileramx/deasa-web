import type { Metadata } from "next";
import { FinancingContent } from "@/components/pages/FinancingContent";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Auto Financing — Explore Your Options",
  description: "Financing available for all credit situations at Deasa Auto Sales in San Carlos, CA. First-time buyers welcome. ITIN programs may be available. Checking your options has no impact to your credit. Se habla español.",
  path: "/financing",
});

export default function FinancingPage() {
  return <FinancingContent />;
}
