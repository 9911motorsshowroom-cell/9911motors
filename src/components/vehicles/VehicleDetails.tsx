"use client";

import Link from "next/link";
import { Calendar, Gauge, Fuel, Cog, Compass, Navigation, Globe2, Palette, Zap } from "lucide-react";
import type { Vehicle } from "@/lib/types";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { formatMileage, formatPrice } from "@/lib/utils";
import { siteConfig } from "@/lib/config";
import { cn } from "@/lib/utils";

export function VehicleDetails({ vehicle }: { vehicle: Vehicle }) {
  const { t, locale } = useLanguage();

  const specs = [
    { icon: Calendar, label: t.vehicle.year, value: vehicle.year },
    { icon: Gauge, label: t.vehicle.mileage, value: formatMileage(vehicle.mileage, locale) },
    { icon: Palette, label: t.vehicle.color, value: vehicle.color },
    { icon: Zap, label: t.vehicle.engine, value: vehicle.engine },
    { icon: Cog, label: t.vehicle.horsepower, value: `${vehicle.horsepower} ${t.vehicle.hp}` },
    { icon: Cog, label: t.vehicle.transmission, value: t.vehicle[vehicle.transmission] },
    { icon: Fuel, label: t.vehicle.fuelType, value: t.vehicle[vehicle.fuel_type] },
    { icon: Navigation, label: t.vehicle.steeringSide, value: t.vehicle[vehicle.steering_side] },
    { icon: Compass, label: t.vehicle.driveType, value: t.vehicle[vehicle.drive_type] },
    { icon: Globe2, label: t.vehicle.countryOfOrigin, value: vehicle.country_of_origin },
  ];

  const description = locale === "mn" ? vehicle.description_mn : vehicle.description_en;

  return (
    <div>
      <div className="flex flex-wrap items-center gap-2">
        {vehicle.is_featured && (
          <span className="rounded-full bg-gold px-3 py-1 text-xs font-semibold uppercase tracking-wide text-black">
            {t.common.featured}
          </span>
        )}
        <span className="rounded-full border border-gold/50 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-gold">
          {vehicle.category === "available" ? t.vehicle.categoryAvailable : t.vehicle.categoryImport}
        </span>
        {vehicle.is_sold && (
          <span className="rounded-full border border-red-500/50 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-red-500">
            {t.common.sold}
          </span>
        )}
      </div>

      <h1 className="mt-3 font-display text-3xl font-bold sm:text-4xl">
        {vehicle.brand} {vehicle.model}
      </h1>
      {vehicle.trim && <p className="mt-1 text-lg text-muted">{vehicle.trim}</p>}

      <p
        className={cn(
          "mt-4 font-display text-3xl font-bold",
          vehicle.is_sold ? "text-muted line-through" : "text-gold"
        )}
      >
        {formatPrice(vehicle.price, vehicle.currency)}
      </p>

      <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
        {specs.map((spec) => (
          <div
            key={spec.label}
            className="flex items-center gap-3 rounded-xl border border-border bg-surface-2 p-3"
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gold/10 text-gold">
              <spec.icon size={18} />
            </div>
            <div className="min-w-0">
              <p className="text-xs uppercase tracking-wide text-muted">{spec.label}</p>
              <p className="truncate font-semibold">{spec.value}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8">
        <h2 className="font-display text-xl font-semibold">{t.vehicle.description}</h2>
        <p className="mt-2 whitespace-pre-line leading-relaxed text-muted">{description}</p>
      </div>

      <div className="mt-8 flex flex-wrap gap-3">
        <a
          href={siteConfig.phoneHref}
          className="inline-flex items-center gap-2 rounded-full bg-gold px-7 py-3.5 text-sm font-semibold text-black transition-transform hover:scale-105"
        >
          {t.common.callNow}: {siteConfig.phone}
        </a>
        <Link
          href="/contact"
          className="inline-flex items-center gap-2 rounded-full border border-border px-7 py-3.5 text-sm font-semibold transition-colors hover:border-gold hover:text-gold"
        >
          {t.vehicle.enquireAbout}
        </Link>
      </div>
    </div>
  );
}
