import type { Metadata } from "next";
import { getAllVehiclesForAdmin } from "@/lib/data";
import { AdminSearch } from "@/components/admin/AdminSearch";
import { AdminVehicleList } from "@/components/admin/AdminVehicleList";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { AddVehicleLink } from "@/components/admin/AddVehicleLink";

export const metadata: Metadata = {
  title: "Manage Vehicles",
  robots: { index: false, follow: false },
};

export default async function AdminVehiclesPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q } = await searchParams;
  const vehicles = await getAllVehiclesForAdmin(q);

  return (
    <div>
      <AdminPageHeader />

      <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <AdminSearch />
        <AddVehicleLink />
      </div>

      <div className="mt-6">
        <AdminVehicleList vehicles={vehicles} />
      </div>
    </div>
  );
}
