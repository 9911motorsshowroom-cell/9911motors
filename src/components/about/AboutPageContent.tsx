"use client";

import Image from "next/image";
import { CheckCircle2 } from "lucide-react";
import { useLanguage } from "@/lib/i18n/LanguageProvider";

export function AboutPageContent() {
  const { t } = useLanguage();

  const stats = [
    { label: t.about.statsCars, value: "500+" },
    { label: t.about.statsClients, value: "350+" },
    { label: t.about.statsCountries, value: "8" },
    { label: t.about.statsYears, value: "10+" },
  ];

  const values = [t.about.value1, t.about.value2, t.about.value3, t.about.value4];

  return (
    <div>
      <section className="relative flex min-h-[50vh] items-center overflow-hidden bg-black">
        <Image
          src="https://images.unsplash.com/photo-1617814076367-b759c7d7e738?w=2000&q=80"
          alt="9911 Motors showroom"
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-50"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-black/30" />
        <div className="relative mx-auto max-w-7xl px-4 py-24 text-center sm:px-6 lg:px-8">
          <h1 className="font-display text-4xl font-bold text-white sm:text-5xl">{t.about.title}</h1>
          <p className="mx-auto mt-3 max-w-2xl text-gray-300">{t.about.subtitle}</p>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2">
          <div>
            <h2 className="font-display text-2xl font-bold text-gold">{t.about.storyTitle}</h2>
            <p className="mt-3 leading-relaxed text-muted">{t.about.storyText}</p>
          </div>
          <div>
            <h2 className="font-display text-2xl font-bold text-gold">{t.about.missionTitle}</h2>
            <p className="mt-3 leading-relaxed text-muted">{t.about.missionText}</p>
          </div>
        </div>

        <div className="mt-14">
          <h2 className="text-center font-display text-2xl font-bold">{t.about.valuesTitle}</h2>
          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {values.map((value) => (
              <div
                key={value}
                className="flex items-center gap-3 rounded-xl border border-border bg-surface-2 p-4"
              >
                <CheckCircle2 size={20} className="shrink-0 text-gold" />
                <span className="font-medium">{value}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-14 grid grid-cols-2 gap-6 rounded-2xl border border-gold/30 bg-surface p-8 sm:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="font-display text-3xl font-bold text-gold sm:text-4xl">{stat.value}</p>
              <p className="mt-1 text-xs uppercase tracking-wide text-muted sm:text-sm">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
