import { Ban, CircleCheck, CircleOff, type LucideIcon } from "lucide-react";
import type { CompanyStatus } from "@/types/company";

/** The statuses a company may move to. The backend enforces the same rule. */
export const NEXT_STATUSES: Record<CompanyStatus, CompanyStatus[]> = {
  ACTIVE: ["SUSPENDED", "DEACTIVATED"],
  SUSPENDED: ["ACTIVE", "DEACTIVATED"],
  DEACTIVATED: ["ACTIVE"],
};

interface StatusInfo {
  label: string;
  badge: string;
  icon: LucideIcon;
  /** The action that moves a company to this status. */
  action: string;
  description: string;
}

export const COMPANY_STATUS: Record<CompanyStatus, StatusInfo> = {
  ACTIVE: {
    label: "Active",
    badge: "bg-sky-50 text-sky-700",
    icon: CircleCheck,
    action: "Reactivate",
    description: "Its admins and drivers can log in and use FleetNemt again.",
  },
  SUSPENDED: {
    label: "Suspended",
    badge: "bg-red-600 text-white",
    icon: Ban,
    action: "Suspend",
    description:
      "For a temporary block, such as a late payment. Its admins and drivers lose access on their next request and can't log in until you reactivate it. No data is deleted.",
  },
  DEACTIVATED: {
    label: "Deactivated",
    badge: "bg-slate-600 text-white",
    icon: CircleOff,
    action: "Deactivate",
    description:
      "For a company that has left FleetNemt. Its admins and drivers lose access on their next request. No data is deleted, and you can reactivate it later.",
  },
};
