import { Ban, CircleCheck } from "lucide-react";
import { cn } from "@/lib/utils";
import type { CompanyStatus } from "@/types/company";

/** Account status of the company itself (not its package). Icon pill, so it reads apart from package badges. */
export function CompanyStatusBadge({ status }: { status: CompanyStatus }) {
  const active = status === "ACTIVE";
  const Icon = active ? CircleCheck : Ban;
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-xs font-medium",
        active ? "bg-sky-50 text-sky-700" : "bg-red-600 text-white",
      )}
    >
      <Icon className="size-3.5" />
      {active ? "Active" : "Suspended"}
    </span>
  );
}
