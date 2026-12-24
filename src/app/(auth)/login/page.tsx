import type { Metadata } from "next";
import { CompanyLogin } from "@/components/auth/company-login";

export const metadata: Metadata = { title: "Sign in" };

export default function LoginPage() {
  return <CompanyLogin />;
}
