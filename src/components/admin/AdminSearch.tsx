"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { Search } from "lucide-react";
import { useLanguage } from "@/lib/i18n/LanguageProvider";

export function AdminSearch() {
  const { t } = useLanguage();
  const router = useRouter();
  const searchParams = useSearchParams();

  const onChange = (value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (value) {
      params.set("q", value);
    } else {
      params.delete("q");
    }
    router.push(`/admin/vehicles?${params.toString()}`);
  };

  return (
    <div className="relative w-full sm:max-w-xs">
      <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
      <input
        type="text"
        defaultValue={searchParams.get("q") ?? ""}
        onChange={(e) => onChange(e.target.value)}
        placeholder={t.admin.searchInventory}
        className="w-full rounded-full border border-border bg-background py-2.5 pl-9 pr-4 text-sm focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold"
      />
    </div>
  );
}
