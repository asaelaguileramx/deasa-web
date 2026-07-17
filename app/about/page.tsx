import type { Metadata } from "next";
import { AboutContent } from "@/components/pages/AboutContent";
import { pageMetadata } from "@/lib/seo";
export const metadata: Metadata = pageMetadata({
  title: "About Us",
  description: "Deasa Auto Sales is a family-owned used-car dealership in San Carlos, CA serving English- and Spanish-speaking customers.",
  path: "/about",
});
export default function AboutPage() { return <AboutContent />; }
