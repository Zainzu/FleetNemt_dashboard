import { RoleGuard } from "@/components/auth/role-guard";
import { BillingShell } from "@/components/billing/billing-shell";

/** Company pages that don't need an active package: still logged in, with header and logout. */
export default function BillingLayout({ children }: LayoutProps<"/">) {
  return (
    <RoleGuard allow={["COMPANY_ADMIN"]}>
      <BillingShell>{children}</BillingShell>
    </RoleGuard>
  );
}
