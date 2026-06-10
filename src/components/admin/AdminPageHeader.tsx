"use client";

import { useLanguage } from "@/lib/i18n/LanguageProvider";

export function AdminPageHeader() {
  const { t } = useLanguage();
  return <h1 className="font-display text-3xl font-bold">{t.admin.manageVehicles}</h1>;
}
