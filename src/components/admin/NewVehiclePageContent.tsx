"use client";

import { useLanguage } from "@/lib/i18n/LanguageProvider";
import type { VehicleFormState } from "@/lib/types";
import { VehicleForm } from "./VehicleForm";

export function NewVehiclePageContent({
  action,
}: {
  action: (state: VehicleFormState, formData: FormData) => Promise<VehicleFormState>;
}) {
  const { t } = useLanguage();
  return (
    <div>
      <h1 className="font-display text-3xl font-bold">{t.admin.addVehicle}</h1>
      <div className="mt-6">
        <VehicleForm action={action} />
      </div>
    </div>
  );
}
