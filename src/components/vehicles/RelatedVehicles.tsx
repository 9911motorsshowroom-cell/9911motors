"use client";

import type { Vehicle } from "@/lib/types";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { VehicleCard } from "./VehicleCard";

export function RelatedVehicles({ vehicles }: { vehicles: Vehicle[] }) {
  const { t } = useLanguage();

  if (vehicles.length === 0) return null;

  return (
    <section className="mt-16 border-t border-border pt-10">
      <h2 className="font-display text-2xl font-bold sm:text-3xl">{t.vehicle.relatedTitle}</h2>
      <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {vehicles.map((vehicle) => (
          <VehicleCard key={vehicle.id} vehicle={vehicle} />
        ))}
      </div>
    </section>
  );
}
