import type { Metadata } from "next";
import { getAdminStats } from "@/lib/data";
import { DashboardContent } from "@/components/admin/DashboardContent";

export const metadata: Metadata = {
  title: "Dashboard",
  robots: { index: false, follow: false },
};

export default async function AdminDashboardPage() {
  const stats = await getAdminStats();
  return <DashboardContent stats={stats} />;
}
