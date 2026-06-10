"use client";

import Image from "next/image";
import Link from "next/link";
import { Fuel, Gauge, Calendar, Cog } from "lucide-react";
import type { Vehicle } from "@/lib/types";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { formatMileage, formatPrice } from "@/lib/utils";
import { cn } from "@/lib/utils";

export function VehicleCard({ vehicle, priority = false }: { vehicle: Vehicle; priority?: boolean }) {
  const { t, locale } = useLanguage();

  return (
    <Link
      href={`/vehicles/${vehicle.slug}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-surface-2 transition-all duration-300 hover:-translate-y-1 hover:border-gold/50 hover:shadow-xl hover:shadow-gold/5"
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-surface">
        {vehicle.cover_image ? (
          <Image
            src={vehicle.cover_image}
            alt={`${vehicle.brand} ${vehicle.model} ${vehicle.year}`}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover transition-transform duration-700 group-hover:scale-105"
            priority={priority}
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-muted">
            {t.common.noResults}
          </div>
        )}

        <div className="absolute left-3 top-3 flex flex-wrap gap-2">
          {vehicle.is_featured && (
            <span className="rounded-full bg-gold px-3 py-1 text-xs font-semibold uppercase tracking-wide text-black">
              {t.common.featured}
            </span>
          )}
          {vehicle.category === "import" && (
            <span className="rounded-full border border-gold/60 bg-black/60 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-gold backdrop-blur-sm">
              {t.inventory.categoryImport}
            </span>
          )}
        </div>

        {vehicle.is_sold && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/50">
            <span className="rotate-[-8deg] rounded border-2 border-white px-4 py-1 text-lg font-bold uppercase tracking-widest text-white">
              {t.common.sold}
            </span>
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col p-4">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-display text-lg font-semibold leading-tight">
            {vehicle.brand} {vehicle.model}
          </h3>
        </div>
        {vehicle.trim && <p className="text-sm text-muted">{vehicle.trim}</p>}

        <p
          className={cn(
            "mt-2 font-display text-xl font-bold",
            vehicle.is_sold ? "text-muted line-through" : "text-gold"
          )}
        >
          {formatPrice(vehicle.price, vehicle.currency)}
        </p>

        <div className="mt-3 grid grid-cols-2 gap-2 text-xs text-muted">
          <span className="flex items-center gap-1.5">
            <Calendar size={14} className="text-gold" /> {vehicle.year}
          </span>
          <span className="flex items-center gap-1.5">
            <Gauge size={14} className="text-gold" /> {formatMileage(vehicle.mileage, locale)}
          </span>
          <span className="flex items-center gap-1.5">
            <Fuel size={14} className="text-gold" /> {t.vehicle[vehicle.fuel_type]}
          </span>
          <span className="flex items-center gap-1.5">
            <Cog size={14} className="text-gold" /> {t.vehicle[vehicle.transmission]}
          </span>
        </div>
      </div>
    </Link>
  );
}
