import { AuthShell } from "@/components/auth/auth-shell";
import { GuestGuard } from "@/components/auth/guest-guard";

/** Super admin login, kept apart from the company pages in (auth). */
export default function AdminAuthLayout({ children }: LayoutProps<"/">) {
  return (
    <AuthShell portal="admin">
      <GuestGuard>{children}</GuestGuard>
    </AuthShell>
  );
}
