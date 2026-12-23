import { AuthShell } from "@/components/auth/auth-shell";
import { GuestGuard } from "@/components/auth/guest-guard";

export default function AuthLayout({ children }: LayoutProps<"/">) {
  return (
    <AuthShell>
      <GuestGuard>{children}</GuestGuard>
    </AuthShell>
  );
}
