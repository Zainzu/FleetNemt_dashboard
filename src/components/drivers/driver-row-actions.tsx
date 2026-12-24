"use client";

import { MoreHorizontal, Pencil, UserCheck, UserX } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useIsImpersonating } from "@/hooks/impersonation/use-is-impersonating";
import type { Driver } from "@/types/driver";

interface DriverRowActionsProps {
  driver: Driver;
  onEdit: (driver: Driver) => void;
  onChangeStatus: (driver: Driver) => void;
  onlyDeactivate: boolean; // no running plan
}

export function DriverRowActions({ driver, onEdit, onChangeStatus, onlyDeactivate }: DriverRowActionsProps) {
  const impersonating = useIsImpersonating();
  const active = driver.status === "ACTIVE";
  if (onlyDeactivate && (!active || impersonating)) return null; // nothing the API would accept

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        aria-label={`Actions for ${driver.firstName} ${driver.lastName}`}
        className="ml-auto flex size-9 items-center justify-center rounded-lg text-muted-foreground outline-none transition-colors hover:bg-accent hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 data-popup-open:bg-accent"
      >
        <MoreHorizontal className="size-4.5" />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-48 rounded-xl p-1.5">
        {!onlyDeactivate && (
          <DropdownMenuItem className="h-10 gap-2.5 rounded-lg px-3" onClick={() => onEdit(driver)}>
            <Pencil />
            Edit details
          </DropdownMenuItem>
        )}
        {!impersonating && (
          <>
            {!onlyDeactivate && <DropdownMenuSeparator />}
            <DropdownMenuItem
              className={
                active
                  ? "h-10 gap-2.5 rounded-lg px-3 text-red-600 focus:bg-red-50 focus:text-red-700 [&_svg]:text-red-600"
                  : "h-10 gap-2.5 rounded-lg px-3 text-emerald-700 focus:bg-emerald-50 focus:text-emerald-800 [&_svg]:text-emerald-700"
              }
              onClick={() => onChangeStatus(driver)}
            >
              {active ? <UserX /> : <UserCheck />}
              {active ? "Deactivate" : "Activate"}
            </DropdownMenuItem>
          </>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
