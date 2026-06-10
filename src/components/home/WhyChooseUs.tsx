"use client";

import { BadgeCheck, Globe, HandHeart, ShieldCheck } from "lucide-react";
import { useLanguage } from "@/lib/i18n/LanguageProvider";

export function WhyChooseUs() {
  const { t } = useLanguage();

  const items = [
    { icon: BadgeCheck, title: t.home.why1Title, desc: t.home.why1Desc },
    { icon: ShieldCheck, title: t.home.why2Title, desc: t.home.why2Desc },
    { icon: Globe, title: t.home.why3Title, desc: t.home.why3Desc },
    { icon: HandHeart, title: t.home.why4Title, desc: t.home.why4Desc },
  ];

  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="text-center">
        <h2 className="font-display text-3xl font-bold sm:text-4xl">{t.home.whyTitle}</h2>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((item, i) => (
          <div
            key={item.title}
            className="animate-fade-in-up rounded-2xl border border-border bg-surface-2 p-6 text-center transition-colors hover:border-gold/50"
            style={{ animationDelay: `${i * 100}ms` }}
          >
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-gold/10 text-gold">
              <item.icon size={22} />
            </div>
            <h3 className="mt-4 font-display text-lg font-semibold">{item.title}</h3>
            <p className="mt-2 text-sm text-muted">{item.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
