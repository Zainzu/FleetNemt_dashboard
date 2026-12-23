import { COMPANY_STATUS } from "@/lib/company-status";
import { cn } from "@/lib/utils";
import type { CompanyStatus } from "@/types/company";

/** Account status of the company itself (not its package). Icon pill, so it reads apart from package badges. */
export function CompanyStatusBadge({ status, label }: { status: CompanyStatus; label?: string }) {
  const { label: statusLabel, badge, icon: Icon } = COMPANY_STATUS[status];
  return (
    <span className={cn("inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-xs font-medium", badge)}>
      <Icon className="size-3.5" />
      {label ?? statusLabel}
    </span>
  );
}
