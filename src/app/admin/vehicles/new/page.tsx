import type { Metadata } from "next";
import { createVehicle } from "../actions";
import { NewVehiclePageContent } from "@/components/admin/NewVehiclePageContent";

export const metadata: Metadata = {
  title: "Add Vehicle",
  robots: { index: false, follow: false },
};

export default function NewVehiclePage() {
  return <NewVehiclePageContent action={createVehicle} />;
}
