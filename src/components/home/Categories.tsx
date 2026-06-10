"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { useLanguage } from "@/lib/i18n/LanguageProvider";

export function Categories() {
  const { t } = useLanguage();

  const cards = [
    {
      href: "/inventory?category=available",
      title: t.home.availableTitle,
      desc: t.home.availableDesc,
      cta: t.inventory.categoryAvailable,
      image:
        "https://images.unsplash.com/photo-1617814076367-b759c7d7e738?w=1200&q=80",
    },
    {
      href: "/inventory?category=import",
      title: t.home.importTitle,
      desc: t.home.importDesc,
      cta: t.inventory.categoryImport,
      image:
        "https://images.unsplash.com/photo-1614200187524-dc4b892acf16?w=1200&q=80",
    },
  ];

  return (
    <section className="bg-surface py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="font-display text-3xl font-bold sm:text-4xl">{t.home.categoriesTitle}</h2>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          {cards.map((card) => (
            <Link
              key={card.href}
              href={card.href}
              className="group relative flex h-80 flex-col justify-end overflow-hidden rounded-2xl border border-border"
            >
              <Image
                src={card.image}
                alt={card.title}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
              <div className="relative p-8">
                <h3 className="font-display text-2xl font-bold text-white">{card.title}</h3>
                <p className="mt-2 max-w-md text-sm text-gray-300">{card.desc}</p>
                <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-gold">
                  {card.cta}
                  <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
