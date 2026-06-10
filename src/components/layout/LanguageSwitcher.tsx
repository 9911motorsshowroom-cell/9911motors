"use client";

import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { cn } from "@/lib/utils";

export function LanguageSwitcher() {
  const { locale, setLocale } = useLanguage();

  return (
    <div className="inline-flex items-center rounded-full border border-border p-0.5 text-xs font-semibold">
      <button
        type="button"
        onClick={() => setLocale("mn")}
        className={cn(
          "rounded-full px-2.5 py-1 transition-colors",
          locale === "mn" ? "bg-gold text-black" : "text-muted hover:text-foreground"
        )}
        aria-pressed={locale === "mn"}
      >
        MN
      </button>
      <button
        type="button"
        onClick={() => setLocale("en")}
        className={cn(
          "rounded-full px-2.5 py-1 transition-colors",
          locale === "en" ? "bg-gold text-black" : "text-muted hover:text-foreground"
        )}
        aria-pressed={locale === "en"}
      >
        EN
      </button>
    </div>
  );
}
