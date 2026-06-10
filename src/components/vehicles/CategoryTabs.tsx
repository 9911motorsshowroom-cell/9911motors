"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { cn } from "@/lib/utils";

export function CategoryTabs() {
  const { t } = useLanguage();
  const router = useRouter();
  const searchParams = useSearchParams();
  const value = searchParams.get("category") ?? "all";

  const tabs = [
    { value: "all", label: t.inventory.categoryAll },
    { value: "available", label: t.inventory.categoryAvailable },
    { value: "import", label: t.inventory.categoryImport },
  ];

  const onChange = (next: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (next === "all") {
      params.delete("category");
    } else {
      params.set("category", next);
    }
    params.delete("page");
    router.push(`/inventory?${params.toString()}`);
  };

  return (
    <div className="inline-flex flex-wrap gap-2 rounded-full border border-border p-1">
      {tabs.map((tab) => (
        <button
          key={tab.value}
          type="button"
          onClick={() => onChange(tab.value)}
          className={cn(
            "rounded-full px-4 py-2 text-sm font-semibold transition-colors",
            value === tab.value ? "bg-gold text-black" : "text-muted hover:text-foreground"
          )}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
}
