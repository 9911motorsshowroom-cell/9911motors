import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getVehicleById } from "@/lib/data";
import { updateVehicle } from "../../actions";
import { EditVehiclePageContent } from "@/components/admin/EditVehiclePageContent";

export const metadata: Metadata = {
  title: "Edit Vehicle",
  robots: { index: false, follow: false },
};

export default async function EditVehiclePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const vehicle = await getVehicleById(id);

  if (!vehicle) {
    notFound();
  }

  const action = updateVehicle.bind(null, vehicle.id);

  return <EditVehiclePageContent vehicle={vehicle} action={action} />;
}
