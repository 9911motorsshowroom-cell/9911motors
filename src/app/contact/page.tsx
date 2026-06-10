import type { Metadata } from "next";
import { ContactPageContent } from "@/components/contact/ContactPageContent";
import { siteConfig } from "@/lib/config";

export const metadata: Metadata = {
  title: "Contact",
  description: `Get in touch with ${siteConfig.name}. Visit our showroom at ${siteConfig.address} or call ${siteConfig.phone}.`,
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return <ContactPageContent />;
}
