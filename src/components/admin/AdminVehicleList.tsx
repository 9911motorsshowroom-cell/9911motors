"use client";

import Image from "next/image";
import Link from "next/link";
import { useTransition } from "react";
import { Pencil, Star, Trash2 } from "lucide-react";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { formatPrice } from "@/lib/utils";
import { cn } from "@/lib/utils";
import type { Vehicle } from "@/lib/types";
import { deleteVehicle, toggleFeatured, toggleSold } from "@/app/admin/vehicles/actions";

export function AdminVehicleList({ vehicles }: { vehicles: Vehicle[] }) {
  const { t } = useLanguage();
  const [isPending, startTransition] = useTransition();

  if (vehicles.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-border py-24 text-center">
        <p className="text-lg font-semibold">{t.common.noResults}</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {vehicles.map((vehicle) => (
        <div
          key={vehicle.id}
          className="flex flex-col overflow-hidden rounded-2xl border border-border bg-surface-2"
        >
          <div className="relative aspect-[4/3] w-full bg-surface">
            {vehicle.cover_image && (
              <Image
                src={vehicle.cover_image}
                alt={`${vehicle.brand} ${vehicle.model}`}
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover"
              />
            )}
            <div className="absolute left-2 top-2 flex flex-col gap-1">
              {vehicle.is_featured && (
                <span className="rounded-full bg-gold px-2.5 py-0.5 text-xs font-semibold text-black">
                  {t.common.featured}
                </span>
              )}
              {vehicle.is_sold && (
                <span className="rounded-full bg-red-500 px-2.5 py-0.5 text-xs font-semibold text-white">
                  {t.common.sold}
                </span>
              )}
            </div>
          </div>

          <div className="flex flex-1 flex-col p-4">
            <h3 className="font-display text-lg font-semibold leading-tight">
              {vehicle.brand} {vehicle.model}
            </h3>
            {vehicle.trim && <p className="text-sm text-muted">{vehicle.trim}</p>}
            <p className="mt-1 font-semibold text-gold">{formatPrice(vehicle.price, vehicle.currency)}</p>
            <p className="text-xs text-muted">
              {vehicle.year} &middot; {vehicle.country_of_origin}
            </p>

            <div className="mt-4 flex flex-wrap gap-2">
              <Link
                href={`/admin/vehicles/${vehicle.id}/edit`}
                className="inline-flex items-center gap-1.5 rounded-full border border-border px-3 py-1.5 text-xs font-semibold transition-colors hover:border-gold hover:text-gold"
              >
                <Pencil size={13} />
                {t.admin.editVehicle}
              </Link>

              <button
                type="button"
                disabled={isPending}
                onClick={() => startTransition(() => toggleFeatured(vehicle.id, vehicle.is_featured))}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors",
                  vehicle.is_featured
                    ? "border-gold bg-gold/10 text-gold"
                    : "border-border hover:border-gold hover:text-gold"
                )}
              >
                <Star size={13} />
                {t.admin.featured}
              </button>

              <button
                type="button"
                disabled={isPending}
                onClick={() => startTransition(() => toggleSold(vehicle.id, vehicle.is_sold))}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors",
                  vehicle.is_sold
                    ? "border-red-500 bg-red-500/10 text-red-500"
                    : "border-border hover:border-gold hover:text-gold"
                )}
              >
                {vehicle.is_sold ? t.admin.markAvailable : t.admin.markSold}
              </button>

              <button
                type="button"
                disabled={isPending}
                onClick={() => {
                  if (window.confirm(t.admin.confirmDelete)) {
                    startTransition(() => deleteVehicle(vehicle.id));
                  }
                }}
                className="ml-auto inline-flex items-center gap-1.5 rounded-full border border-border px-3 py-1.5 text-xs font-semibold text-red-500 transition-colors hover:border-red-500"
              >
                <Trash2 size={13} />
                {t.admin.deleteVehicle}
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
