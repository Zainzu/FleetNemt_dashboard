"use client";

import { MoreHorizontal, Pencil, UserRoundCheck, UserRoundX } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useIsImpersonating } from "@/hooks/impersonation/use-is-impersonating";
import { VEHICLE_STATUSES } from "@/lib/vehicle-status";
import type { Vehicle, VehicleStatus } from "@/types/vehicle";
import { STATUS_ACTION } from "./vehicle-status-dialog";

const ITEM = "h-10 gap-2.5 rounded-lg px-3";

export interface VehicleActions {
  onEdit: (vehicle: Vehicle) => void;
  onAssign: (vehicle: Vehicle) => void;
  onUnassign: (vehicle: Vehicle) => void;
  onChangeStatus: (vehicle: Vehicle, status: VehicleStatus) => void;
}

export function VehicleRowActions({ vehicle, onEdit, onAssign, onUnassign, onChangeStatus }: VehicleActions & { vehicle: Vehicle }) {
  const impersonating = useIsImpersonating();
  const nextStatuses = impersonating ? [] : VEHICLE_STATUSES.filter((status) => status !== vehicle.status);

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        aria-label={`Actions for ${vehicle.plateNumber}`}
        className="ml-auto flex size-9 items-center justify-center rounded-lg text-muted-foreground outline-none transition-colors hover:bg-accent hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 data-popup-open:bg-accent"
      >
        <MoreHorizontal className="size-4.5" />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-56 rounded-xl p-1.5">
        <DropdownMenuItem className={ITEM} onClick={() => onEdit(vehicle)}>
          <Pencil />
          Edit details
        </DropdownMenuItem>
        {vehicle.status === "ACTIVE" && (
          <DropdownMenuItem className={ITEM} onClick={() => onAssign(vehicle)}>
            <UserRoundCheck />
            {vehicle.driver ? "Change driver" : "Assign driver"}
          </DropdownMenuItem>
        )}
        {vehicle.driver && (
          <DropdownMenuItem className={ITEM} onClick={() => onUnassign(vehicle)}>
            <UserRoundX />
            Unassign driver
          </DropdownMenuItem>
        )}
        {nextStatuses.length > 0 && <DropdownMenuSeparator />}
        {nextStatuses.map((status) => {
          const { icon: Icon, label } = STATUS_ACTION[status];
          return (
            <DropdownMenuItem
              key={status}
              className={status === "INACTIVE" ? `${ITEM} text-red-600 focus:bg-red-50 focus:text-red-700 [&_svg]:text-red-600` : ITEM}
              onClick={() => onChangeStatus(vehicle, status)}
            >
              <Icon />
              {label}
            </DropdownMenuItem>
          );
        })}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
