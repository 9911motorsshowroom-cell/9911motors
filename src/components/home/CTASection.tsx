"use client";

import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { siteConfig } from "@/lib/config";

export function CTASection() {
  const { t } = useLanguage();

  return (
    <section className="relative overflow-hidden bg-black py-20">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_var(--tw-gradient-stops))] from-gold/15 via-transparent to-transparent" />
      <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <h2 className="font-display text-3xl font-bold text-white sm:text-4xl">
          {t.home.ctaTitle}
        </h2>
        <p className="mt-3 text-gray-300">{t.home.ctaSubtitle}</p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link
            href="/inventory"
            className="group inline-flex items-center gap-2 rounded-full bg-gold px-7 py-3.5 text-sm font-semibold text-black transition-transform hover:scale-105"
          >
            {t.home.ctaButton}
            <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
          </Link>
          <a
            href={siteConfig.phoneHref}
            className="inline-flex items-center gap-2 rounded-full border border-white/30 px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:border-gold hover:text-gold"
          >
            <Phone size={16} />
            {siteConfig.phone}
          </a>
        </div>
      </div>
    </section>
  );
}
