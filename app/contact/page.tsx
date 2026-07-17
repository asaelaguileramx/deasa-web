import type { Metadata } from "next";
import { ContactContent } from "@/components/pages/ContactContent";
import { pageMetadata } from "@/lib/seo";
export const metadata: Metadata = pageMetadata({
  title: "Contact & Visit",
  description: "Call, text, or WhatsApp Deasa Auto Sales in San Carlos, CA. Get directions and hours. Se habla español.",
  path: "/contact",
});
export default function ContactPage() { return <ContactContent />; }
