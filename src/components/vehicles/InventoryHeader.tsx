"use client";

import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { CategoryTabs } from "./CategoryTabs";
import { SortDropdown } from "./SortDropdown";

export function InventoryHeader({ total }: { total: number }) {
  const { t } = useLanguage();

  return (
    <div className="mb-8">
      <h1 className="font-display text-4xl font-bold sm:text-5xl">{t.inventory.title}</h1>
      <p className="mt-2 text-muted">{t.inventory.subtitle}</p>

      <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <CategoryTabs />
        <div className="flex items-center justify-between gap-4">
          <span className="text-sm text-muted">
            {total} {t.inventory.results}
          </span>
          <SortDropdown />
        </div>
      </div>
    </div>
  );
}
