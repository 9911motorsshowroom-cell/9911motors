"use client";

import { useLanguage } from "@/lib/i18n/LanguageProvider";
import type { Vehicle, VehicleFormState } from "@/lib/types";
import { VehicleForm } from "./VehicleForm";

export function EditVehiclePageContent({
  vehicle,
  action,
}: {
  vehicle: Vehicle;
  action: (state: VehicleFormState, formData: FormData) => Promise<VehicleFormState>;
}) {
  const { t } = useLanguage();
  return (
    <div>
      <h1 className="font-display text-3xl font-bold">{t.admin.editVehicle}</h1>
      <div className="mt-6">
        <VehicleForm vehicle={vehicle} action={action} />
      </div>
    </div>
  );
}
