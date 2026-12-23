import { CompanyStatusBadge } from "@/components/companies/company-status-badge";
import { COMPANY_STATUS } from "@/lib/company-status";
import { cn } from "@/lib/utils";
import type { UserListItem } from "@/types/user";

const ACCESS = {
  ACTIVE: { label: "Active", badge: "bg-emerald-50 text-emerald-700" },
  PENDING: { label: "Not verified", badge: "bg-amber-50 text-amber-800" },
  NO_SUBSCRIPTION: { label: "No subscription", badge: "bg-red-50 text-red-700" },
  DEACTIVATED: { label: "Inactive", badge: "bg-muted text-muted-foreground" },
};

/** Whether the user can log in; a blocked company is named as the reason. */
export function UserAccessBadge({ user: { access, company } }: { user: UserListItem }) {
  if (access === "COMPANY_BLOCKED") {
    return company && <CompanyStatusBadge status={company.status} label={`Company ${COMPANY_STATUS[company.status].label.toLowerCase()}`} />;
  }
  const { label, badge } = ACCESS[access];
  return <span className={cn("inline-flex rounded-md px-2 py-1 text-xs font-medium", badge)}>{label}</span>;
}
