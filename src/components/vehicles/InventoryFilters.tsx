"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { Filter, Search, X } from "lucide-react";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { cn } from "@/lib/utils";
import {
  DRIVE_TYPES,
  FUEL_TYPES,
  STEERING_SIDES,
  TRANSMISSIONS,
} from "@/lib/types";
import { POPULAR_BRANDS, getModelsForBrand } from "@/lib/brand-models";

interface Props {
  brands: string[];
  countries: string[];
}

const FIELD_KEYS = [
  "q",
  "brand",
  "model",
  "minPrice",
  "maxPrice",
  "minYear",
  "maxYear",
  "minMileage",
  "maxMileage",
  "fuelType",
  "transmission",
  "steeringSide",
  "driveType",
  "country",
  "status",
] as const;

export function InventoryFilters({ brands, countries }: Props) {
  const { t } = useLanguage();
  const router = useRouter();
  const searchParams = useSearchParams();
  const [open, setOpen] = useState(false);

  const [values, setValues] = useState<Record<string, string>>(() => {
    const initial: Record<string, string> = {};
    FIELD_KEYS.forEach((key) => {
      initial[key] = searchParams.get(key) ?? "";
    });
    return initial;
  });

  const update = (key: string, value: string) => {
    setValues((prev) => ({ ...prev, [key]: value }));
  };

  const apply = () => {
    const params = new URLSearchParams(searchParams.toString());
    FIELD_KEYS.forEach((key) => {
      const value = values[key];
      if (value) {
        params.set(key, value);
      } else {
        params.delete(key);
      }
    });
    params.delete("page");
    router.push(`/inventory?${params.toString()}`);
    setOpen(false);
  };

  const clear = () => {
    const params = new URLSearchParams(searchParams.toString());
    FIELD_KEYS.forEach((key) => params.delete(key));
    params.delete("page");
    setValues(() => {
      const reset: Record<string, string> = {};
      FIELD_KEYS.forEach((key) => (reset[key] = ""));
      return reset;
    });
    router.push(`/inventory?${params.toString()}`);
    setOpen(false);
  };

  const selectClass =
    "w-full rounded-lg border border-border bg-background px-3 py-2 text-sm focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold";
  const labelClass = "mb-1.5 block text-xs font-semibold uppercase tracking-wide text-muted";

  return (
    <>
      <div className="mb-4 flex items-center gap-3 lg:hidden">
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="inline-flex items-center gap-2 rounded-full border border-gold/40 px-4 py-2 text-sm font-semibold text-gold"
        >
          <Filter size={16} />
          {t.inventory.filters}
        </button>
      </div>

      <aside
        className={cn(
          "lg:sticky lg:top-24 lg:block lg:h-fit lg:w-72 lg:shrink-0",
          open
            ? "fixed inset-0 z-50 overflow-y-auto bg-background p-4"
            : "hidden"
        )}
      >
        <div className="rounded-2xl border border-border bg-surface-2 p-5">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-display text-lg font-semibold">{t.inventory.filters}</h2>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="rounded-full p-1 lg:hidden"
              aria-label="Close filters"
            >
              <X size={18} />
            </button>
          </div>

          <div className="space-y-4">
            <div>
              <label className={labelClass}>{t.inventory.search}</label>
              <div className="relative">
                <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
                <input
                  type="text"
                  value={values.q}
                  onChange={(e) => update("q", e.target.value)}
                  placeholder={t.inventory.search}
                  className={cn(selectClass, "pl-9")}
                />
              </div>
            </div>

            <div>
              <label className={labelClass}>{t.inventory.brand}</label>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => {
                    update("brand", "");
                    update("model", "");
                  }}
                  className={cn(
                    "rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors",
                    values.brand === ""
                      ? "border-gold bg-gold text-black"
                      : "border-border hover:border-gold hover:text-gold"
                  )}
                >
                  {t.inventory.allBrands}
                </button>
                {POPULAR_BRANDS.map(({ brand }) => (
                  <button
                    key={brand}
                    type="button"
                    onClick={() => {
                      const next = values.brand === brand ? "" : brand;
                      update("brand", next);
                      update("model", "");
                    }}
                    className={cn(
                      "rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors",
                      values.brand === brand
                        ? "border-gold bg-gold text-black"
                        : "border-border hover:border-gold hover:text-gold"
                    )}
                  >
                    {brand}
                  </button>
                ))}
              </div>

              {brands.length > 0 && (
                <div className="mt-2">
                  <select
                    value={POPULAR_BRANDS.some((b) => b.brand === values.brand) ? "" : values.brand}
                    onChange={(e) => {
                      update("brand", e.target.value);
                      update("model", "");
                    }}
                    className={selectClass}
                  >
                    <option value="">{t.inventory.otherBrand}</option>
                    {brands
                      .filter((b) => !POPULAR_BRANDS.some((p) => p.brand === b))
                      .map((b) => (
                        <option key={b} value={b}>
                          {b}
                        </option>
                      ))}
                  </select>
                </div>
              )}
            </div>

            <div>
              <label className={labelClass}>{t.inventory.model}</label>
              {values.brand && getModelsForBrand(values.brand).length > 0 ? (
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => update("model", "")}
                    className={cn(
                      "rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors",
                      values.model === ""
                        ? "border-gold bg-gold text-black"
                        : "border-border hover:border-gold hover:text-gold"
                    )}
                  >
                    {t.inventory.allBrands}
                  </button>
                  {getModelsForBrand(values.brand).map((model) => (
                    <button
                      key={model}
                      type="button"
                      onClick={() => update("model", values.model === model ? "" : model)}
                      className={cn(
                        "rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors",
                        values.model === model
                          ? "border-gold bg-gold text-black"
                          : "border-border hover:border-gold hover:text-gold"
                      )}
                    >
                      {model}
                    </button>
                  ))}
                </div>
              ) : (
                <input
                  type="text"
                  value={values.model}
                  onChange={(e) => update("model", e.target.value)}
                  placeholder={values.brand ? "" : t.inventory.selectBrandFirst}
                  className={selectClass}
                />
              )}
            </div>

            <div>
              <label className={labelClass}>{t.inventory.priceRange} (₮)</label>
              <div className="flex gap-2">
                <input
                  type="number"
                  min={0}
                  placeholder={t.inventory.min}
                  value={values.minPrice}
                  onChange={(e) => update("minPrice", e.target.value)}
                  className={selectClass}
                />
                <input
                  type="number"
                  min={0}
                  placeholder={t.inventory.max}
                  value={values.maxPrice}
                  onChange={(e) => update("maxPrice", e.target.value)}
                  className={selectClass}
                />
              </div>
            </div>

            <div>
              <label className={labelClass}>{t.inventory.yearRange}</label>
              <div className="flex gap-2">
                <input
                  type="number"
                  min={1990}
                  placeholder={t.inventory.min}
                  value={values.minYear}
                  onChange={(e) => update("minYear", e.target.value)}
                  className={selectClass}
                />
                <input
                  type="number"
                  min={1990}
                  placeholder={t.inventory.max}
                  value={values.maxYear}
                  onChange={(e) => update("maxYear", e.target.value)}
                  className={selectClass}
                />
              </div>
            </div>

            <div>
              <label className={labelClass}>{t.inventory.mileageRange}</label>
              <div className="flex gap-2">
                <input
                  type="number"
                  min={0}
                  placeholder={t.inventory.min}
                  value={values.minMileage}
                  onChange={(e) => update("minMileage", e.target.value)}
                  className={selectClass}
                />
                <input
                  type="number"
                  min={0}
                  placeholder={t.inventory.max}
                  value={values.maxMileage}
                  onChange={(e) => update("maxMileage", e.target.value)}
                  className={selectClass}
                />
              </div>
            </div>

            <div>
              <label className={labelClass}>{t.inventory.fuelType}</label>
              <select
                value={values.fuelType}
                onChange={(e) => update("fuelType", e.target.value)}
                className={selectClass}
              >
                <option value="">{t.inventory.allFuelTypes}</option>
                {FUEL_TYPES.map((f) => (
                  <option key={f} value={f}>
                    {t.vehicle[f]}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className={labelClass}>{t.inventory.transmission}</label>
              <select
                value={values.transmission}
                onChange={(e) => update("transmission", e.target.value)}
                className={selectClass}
              >
                <option value="">{t.inventory.allTransmissions}</option>
                {TRANSMISSIONS.map((tr) => (
                  <option key={tr} value={tr}>
                    {t.vehicle[tr]}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className={labelClass}>{t.inventory.steeringSide}</label>
              <select
                value={values.steeringSide}
                onChange={(e) => update("steeringSide", e.target.value)}
                className={selectClass}
              >
                <option value="">{t.inventory.allSteering}</option>
                {STEERING_SIDES.map((s) => (
                  <option key={s} value={s}>
                    {t.vehicle[s]}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className={labelClass}>{t.inventory.driveType}</label>
              <select
                value={values.driveType}
                onChange={(e) => update("driveType", e.target.value)}
                className={selectClass}
              >
                <option value="">{t.inventory.allDriveTypes}</option>
                {DRIVE_TYPES.map((d) => (
                  <option key={d} value={d}>
                    {t.vehicle[d]}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className={labelClass}>{t.inventory.country}</label>
              <select
                value={values.country}
                onChange={(e) => update("country", e.target.value)}
                className={selectClass}
              >
                <option value="">{t.inventory.allCountries}</option>
                {countries.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className={labelClass}>{t.inventory.status}</label>
              <select
                value={values.status}
                onChange={(e) => update("status", e.target.value)}
                className={selectClass}
              >
                <option value="">{t.inventory.allStatus}</option>
                <option value="available">{t.inventory.available}</option>
                <option value="sold">{t.inventory.sold}</option>
              </select>
            </div>

            <div className="flex gap-2 pt-2">
              <button
                type="button"
                onClick={apply}
                className="flex-1 rounded-full bg-gold px-4 py-2.5 text-sm font-semibold text-black transition-transform hover:scale-[1.02]"
              >
                {t.inventory.applyFilters}
              </button>
              <button
                type="button"
                onClick={clear}
                className="rounded-full border border-border px-4 py-2.5 text-sm font-semibold transition-colors hover:border-gold hover:text-gold"
              >
                {t.inventory.clearFilters}
              </button>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
