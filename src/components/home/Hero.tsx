"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Globe2 } from "lucide-react";
import { useLanguage } from "@/lib/i18n/LanguageProvider";

export function Hero() {
  const { t } = useLanguage();

  return (
    <section className="relative flex min-h-[88vh] items-center overflow-hidden bg-black">
      <Image
        src="https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?w=2000&q=80"
        alt="9911 Motors showroom"
        fill
        priority
        sizes="100vw"
        className="object-cover opacity-60"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-black/30" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-transparent to-black/40" />

      <div className="relative mx-auto max-w-7xl px-4 py-32 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="animate-fade-in-up inline-block rounded-full border border-gold/40 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.3em] text-gold">
            {t.common.tagline}
          </span>
          <h1 className="animate-fade-in-up delay-100 mt-6 font-display text-5xl font-bold leading-[1.1] text-white sm:text-6xl lg:text-7xl">
            {t.home.heroTitle.split(" ").map((word, i) => (
              <span key={i} className={i === t.home.heroTitle.split(" ").length - 1 ? "text-gold-gradient" : ""}>
                {word}{" "}
              </span>
            ))}
          </h1>
          <p className="animate-fade-in-up delay-200 mt-6 max-w-xl text-lg text-gray-300">
            {t.home.heroSubtitle}
          </p>
          <div className="animate-fade-in-up delay-300 mt-10 flex flex-wrap gap-4">
            <Link
              href="/inventory"
              className="group inline-flex items-center gap-2 rounded-full bg-gold px-7 py-3.5 text-sm font-semibold text-black transition-transform hover:scale-105"
            >
              {t.home.exploreInventory}
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              href="/inventory?category=import"
              className="group inline-flex items-center gap-2 rounded-full border border-white/30 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:border-gold hover:text-gold"
            >
              <Globe2 size={16} />
              {t.home.importOnDemand}
            </Link>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/60 to-transparent" />
    </section>
  );
}
