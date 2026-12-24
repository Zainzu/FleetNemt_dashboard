"use client";

import { Eye, MoreHorizontal, Pencil, ShieldAlert } from "lucide-react";
import { useRouter } from "next/navigation";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { COMPANY_STATUS, NEXT_STATUSES } from "@/lib/company-status";
import type { CompanyListItem } from "@/types/company";
import type { StatusRequest } from "./company-status-dialog";

interface CompanyRowActionsProps {
  company: CompanyListItem;
  onEdit: (company: CompanyListItem) => void;
  onImpersonate: (company: CompanyListItem) => void;
  onChangeStatus: (request: StatusRequest) => void;
}

/** "…" menu at the end of a company row. Clicks here don't open the row. */
export function CompanyRowActions({ company, onEdit, onImpersonate, onChangeStatus }: CompanyRowActionsProps) {
  const router = useRouter();

  return (
    <div onClick={(e) => e.stopPropagation()}>
      <DropdownMenu>
        <DropdownMenuTrigger
          aria-label={`Actions for ${company.name}`}
          className="ml-auto flex size-9 items-center justify-center rounded-lg text-muted-foreground outline-none transition-colors hover:bg-accent hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 data-popup-open:bg-accent"
        >
          <MoreHorizontal className="size-4.5" />
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-56 rounded-xl p-1.5">
          <DropdownMenuItem className="h-10 gap-2.5 rounded-lg px-3" onClick={() => router.push(`/admin/companies/${company.id}`)}>
            <Eye />
            View details
          </DropdownMenuItem>
          <DropdownMenuItem className="h-10 gap-2.5 rounded-lg px-3" onClick={() => onEdit(company)}>
            <Pencil />
            Edit details
          </DropdownMenuItem>
          {company.status === "ACTIVE" && (
            <DropdownMenuItem className="h-10 gap-2.5 rounded-lg px-3" onClick={() => onImpersonate(company)}>
              <ShieldAlert />
              Impersonate company
            </DropdownMenuItem>
          )}
          <DropdownMenuSeparator />
          {NEXT_STATUSES[company.status].map((next) => {
            const { action, icon: Icon } = COMPANY_STATUS[next];
            return (
              <DropdownMenuItem
                key={next}
                className={
                  next === "ACTIVE"
                    ? "h-10 gap-2.5 rounded-lg px-3 text-emerald-700 focus:bg-emerald-50 focus:text-emerald-800 [&_svg]:text-emerald-700"
                    : "h-10 gap-2.5 rounded-lg px-3 text-red-600 focus:bg-red-50 focus:text-red-700 [&_svg]:text-red-600"
                }
                onClick={() => onChangeStatus({ id: company.id, name: company.name, next })}
              >
                <Icon />
                {action} company
              </DropdownMenuItem>
            );
          })}
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}
