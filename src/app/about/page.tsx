import type { Metadata } from "next";
import { AboutPageContent } from "@/components/about/AboutPageContent";
import { siteConfig } from "@/lib/config";

export const metadata: Metadata = {
  title: "About Us",
  description: `Learn about ${siteConfig.name}, Mongolia's trusted name in luxury automobiles.`,
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return <AboutPageContent />;
}
