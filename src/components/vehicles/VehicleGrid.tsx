"use client";

import type { Vehicle } from "@/lib/types";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { VehicleCard } from "./VehicleCard";

export function VehicleGrid({ vehicles }: { vehicles: Vehicle[] }) {
  const { t } = useLanguage();

  if (vehicles.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-border py-24 text-center">
        <p className="text-lg font-semibold">{t.common.noResults}</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
      {vehicles.map((vehicle, i) => (
        <div key={vehicle.id} className="animate-fade-in-up" style={{ animationDelay: `${(i % 6) * 70}ms` }}>
          <VehicleCard vehicle={vehicle} priority={i < 3} />
        </div>
      ))}
    </div>
  );
}
