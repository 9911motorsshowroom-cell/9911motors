import type { Metadata } from "next";
import { LoginPageContent } from "@/components/admin/LoginPageContent";

export const metadata: Metadata = {
  title: "Admin Login",
  robots: { index: false, follow: false },
};

export default function AdminLoginPage() {
  return <LoginPageContent />;
}
