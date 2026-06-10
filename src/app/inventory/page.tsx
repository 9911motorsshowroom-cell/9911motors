import type { Metadata } from "next";
import { getFilterOptions, getVehicles, PAGE_SIZE } from "@/lib/data";
import type { VehicleFilters } from "@/lib/types";
import { InventoryFilters } from "@/components/vehicles/InventoryFilters";
import { InventoryHeader } from "@/components/vehicles/InventoryHeader";
import { VehicleGrid } from "@/components/vehicles/VehicleGrid";
import { Pagination } from "@/components/vehicles/Pagination";
import { siteConfig } from "@/lib/config";

export const metadata: Metadata = {
  title: "Inventory",
  description: `Browse the full ${siteConfig.name} inventory of luxury vehicles available in Mongolia and on import.`,
  alternates: { canonical: "/inventory" },
};

type SearchParams = Record<string, string | string[] | undefined>;

function toNumber(value?: string) {
  if (!value) return undefined;
  const n = Number(value);
  return Number.isFinite(n) ? n : undefined;
}

function buildFilters(params: SearchParams): VehicleFilters {
  const get = (key: string) => {
    const v = params[key];
    return Array.isArray(v) ? v[0] : v;
  };

  return {
    q: get("q"),
    brand: get("brand"),
    model: get("model"),
    category: (get("category") as VehicleFilters["category"]) || "all",
    minPrice: toNumber(get("minPrice")),
    maxPrice: toNumber(get("maxPrice")),
    minYear: toNumber(get("minYear")),
    maxYear: toNumber(get("maxYear")),
    minMileage: toNumber(get("minMileage")),
    maxMileage: toNumber(get("maxMileage")),
    fuelType: (get("fuelType") as VehicleFilters["fuelType"]) || "all",
    transmission: (get("transmission") as VehicleFilters["transmission"]) || "all",
    steeringSide: (get("steeringSide") as VehicleFilters["steeringSide"]) || "all",
    driveType: (get("driveType") as VehicleFilters["driveType"]) || "all",
    country: get("country"),
    status: (get("status") as VehicleFilters["status"]) || "all",
    sort: (get("sort") as VehicleFilters["sort"]) || "newest",
    page: toNumber(get("page")) || 1,
  };
}

export default async function InventoryPage({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  const params = await searchParams;
  const filters = buildFilters(params);
  const [{ vehicles, total }, { brands, countries }] = await Promise.all([
    getVehicles(filters),
    getFilterOptions(),
  ]);

  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <InventoryHeader total={total} />

      <div className="flex flex-col gap-8 lg:flex-row">
        <InventoryFilters brands={brands} countries={countries} />
        <div className="flex-1">
          <VehicleGrid vehicles={vehicles} />
          <Pagination page={filters.page ?? 1} totalPages={totalPages} />
        </div>
      </div>
    </div>
  );
}
