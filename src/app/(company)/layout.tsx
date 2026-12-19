import { PackageGuard } from "@/components/auth/package-guard";
import { RoleGuard } from "@/components/auth/role-guard";
import { AppShell } from "@/components/layout/app-shell";

export default function CompanyLayout({ children }: LayoutProps<"/">) {
  return (
    <RoleGuard allow={["COMPANY_ADMIN"]}>
      <PackageGuard>
        <AppShell nav="company">{children}</AppShell>
      </PackageGuard>
    </RoleGuard>
  );
}
