"use client";

import Link from "next/link";
import { Plus } from "lucide-react";
import { useLanguage } from "@/lib/i18n/LanguageProvider";

export function AddVehicleLink() {
  const { t } = useLanguage();
  return (
    <Link
      href="/admin/vehicles/new"
      className="inline-flex items-center justify-center gap-2 rounded-full bg-gold px-6 py-2.5 text-sm font-semibold text-black transition-transform hover:scale-105"
    >
      <Plus size={16} />
      {t.admin.addVehicle}
    </Link>
  );
}
