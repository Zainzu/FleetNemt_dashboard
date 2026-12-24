import type { Metadata } from "next";
import { AdminLogin } from "@/components/auth/admin-login";

export const metadata: Metadata = { title: "Super admin", robots: { index: false } };

export default function AdminLoginPage() {
  return <AdminLogin />;
}
