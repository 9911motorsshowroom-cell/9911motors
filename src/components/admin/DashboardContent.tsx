"use client";

import Link from "next/link";
import { Car, CheckCircle2, Plus, Star, XCircle } from "lucide-react";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import type { AdminStats } from "@/lib/data";

export function DashboardContent({ stats }: { stats: AdminStats }) {
  const { t } = useLanguage();

  const cards = [
    { label: t.admin.totalVehicles, value: stats.total, icon: Car, color: "text-gold" },
    { label: t.admin.availableVehicles, value: stats.available, icon: CheckCircle2, color: "text-green-500" },
    { label: t.admin.soldVehicles, value: stats.sold, icon: XCircle, color: "text-red-500" },
    { label: t.admin.featuredVehicles, value: stats.featured, icon: Star, color: "text-gold" },
  ];

  return (
    <div>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-display text-3xl font-bold">{t.admin.dashboard}</h1>
          <p className="mt-1 text-muted">{t.admin.welcomeBack}</p>
        </div>
        <Link
          href="/admin/vehicles/new"
          className="inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3 text-sm font-semibold text-black transition-transform hover:scale-105"
        >
          <Plus size={16} />
          {t.admin.addVehicle}
        </Link>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((card) => (
          <div key={card.label} className="rounded-2xl border border-border bg-surface-2 p-6">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-muted">{card.label}</p>
              <card.icon size={20} className={card.color} />
            </div>
            <p className="mt-3 font-display text-3xl font-bold">{card.value}</p>
          </div>
        ))}
      </div>

      <div className="mt-8 rounded-2xl border border-border bg-surface-2 p-6">
        <Link
          href="/admin/vehicles"
          className="inline-flex items-center gap-2 text-sm font-semibold text-gold"
        >
          {t.admin.manageVehicles} &rarr;
        </Link>
      </div>
    </div>
  );
}
