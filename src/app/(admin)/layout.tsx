import { RoleGuard } from "@/components/auth/role-guard";
import { AppShell } from "@/components/layout/app-shell";

export default function AdminLayout({ children }: LayoutProps<"/">) {
  return (
    <RoleGuard allow={["SUPER_ADMIN"]}>
      <AppShell nav="admin">{children}</AppShell>
    </RoleGuard>
  );
}
