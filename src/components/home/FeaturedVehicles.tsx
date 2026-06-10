"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Vehicle } from "@/lib/types";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { VehicleCard } from "@/components/vehicles/VehicleCard";

export function FeaturedVehicles({ vehicles }: { vehicles: Vehicle[] }) {
  const { t } = useLanguage();

  if (vehicles.length === 0) return null;

  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <span className="text-xs font-semibold uppercase tracking-[0.3em] text-gold">
            {t.common.featured}
          </span>
          <h2 className="mt-2 font-display text-3xl font-bold sm:text-4xl">
            {t.home.featuredTitle}
          </h2>
          <p className="mt-2 max-w-xl text-muted">{t.home.featuredSubtitle}</p>
        </div>
        <Link
          href="/inventory"
          className="group inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-gold"
        >
          {t.common.viewAll}
          <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
        </Link>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {vehicles.map((vehicle, i) => (
          <div key={vehicle.id} className="animate-fade-in-up" style={{ animationDelay: `${i * 80}ms` }}>
            <VehicleCard vehicle={vehicle} priority={i < 3} />
          </div>
        ))}
      </div>
    </section>
  );
}
