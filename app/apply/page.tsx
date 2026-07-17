import type { Metadata } from "next";
import { Suspense } from "react";
import { ApplyContent } from "@/components/pages/ApplyContent";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Apply Securely",
  description: "Continue to our secure financing platform. Deasa Auto Sales does not collect or store sensitive financial information on this website.",
  path: "/apply",
});

export default function ApplyPage() {
  return (
    <section className="section" style={{ borderTop: 0 }}>
      <Suspense fallback={<div className="apply-wrap" />}>
        <ApplyContent />
      </Suspense>
    </section>
  );
}
