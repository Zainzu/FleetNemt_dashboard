"use client";

import { Ban, CircleCheck, Eye, MoreHorizontal } from "lucide-react";
import { useRouter } from "next/navigation";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import type { StatusTarget } from "./company-status-dialog";

interface CompanyRowActionsProps {
  company: StatusTarget;
  onChangeStatus: (company: StatusTarget) => void;
}

/** "…" menu at the end of a company row. Clicks here don't open the row. */
export function CompanyRowActions({ company, onChangeStatus }: CompanyRowActionsProps) {
  const router = useRouter();
  const suspending = company.status === "ACTIVE";

  return (
    <div onClick={(e) => e.stopPropagation()}>
      <DropdownMenu>
        <DropdownMenuTrigger
          aria-label={`Actions for ${company.name}`}
          className="ml-auto flex size-9 items-center justify-center rounded-lg text-muted-foreground outline-none transition-colors hover:bg-accent hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 data-popup-open:bg-accent"
        >
          <MoreHorizontal className="size-4.5" />
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-52 rounded-xl p-1.5">
          <DropdownMenuItem className="h-10 gap-2.5 rounded-lg px-3" onClick={() => router.push(`/admin/companies/${company.id}`)}>
            <Eye />
            View details
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem
            className={
              suspending
                ? "h-10 gap-2.5 rounded-lg px-3 text-red-600 focus:bg-red-50 focus:text-red-700 [&_svg]:text-red-600"
                : "h-10 gap-2.5 rounded-lg px-3 text-emerald-700 focus:bg-emerald-50 focus:text-emerald-800 [&_svg]:text-emerald-700"
            }
            onClick={() => onChangeStatus(company)}
          >
            {suspending ? <Ban /> : <CircleCheck />}
            {suspending ? "Suspend company" : "Reactivate company"}
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}
