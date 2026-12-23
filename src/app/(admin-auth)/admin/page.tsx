import type { Metadata } from "next";
import { LoginForm } from "@/components/auth/login-form";

export const metadata: Metadata = { title: "Super admin", robots: { index: false } };

export default function AdminLoginPage() {
  return <LoginForm portal="admin" />;
}
