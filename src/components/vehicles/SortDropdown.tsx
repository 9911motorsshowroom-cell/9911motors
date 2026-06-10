"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import type { SortOption } from "@/lib/types";

export function SortDropdown() {
  const { t } = useLanguage();
  const router = useRouter();
  const searchParams = useSearchParams();

  const value = (searchParams.get("sort") as SortOption) || "newest";

  const onChange = (next: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (next === "newest") {
      params.delete("sort");
    } else {
      params.set("sort", next);
    }
    params.delete("page");
    router.push(`/inventory?${params.toString()}`);
  };

  const options: { value: SortOption; label: string }[] = [
    { value: "newest", label: t.inventory.sortNewest },
    { value: "oldest", label: t.inventory.sortOldest },
    { value: "price_asc", label: t.inventory.sortCheapest },
    { value: "price_desc", label: t.inventory.sortExpensive },
    { value: "mileage_asc", label: t.inventory.sortMileageLow },
    { value: "mileage_desc", label: t.inventory.sortMileageHigh },
  ];

  return (
    <div className="flex items-center gap-2">
      <label htmlFor="sort" className="hidden text-sm text-muted sm:block">
        {t.inventory.sortBy}
      </label>
      <select
        id="sort"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="rounded-lg border border-border bg-background px-3 py-2 text-sm focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold"
      >
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    </div>
  );
}
