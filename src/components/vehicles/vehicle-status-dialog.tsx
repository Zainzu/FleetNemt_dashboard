"use client";

import { CircleCheck, CircleOff, Loader2, type LucideIcon, Wrench } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { useUpdateVehicleStatus } from "@/hooks/vehicle/use-update-vehicle-status";
import { cn } from "@/lib/utils";
import type { Vehicle, VehicleStatus } from "@/types/vehicle";

export const STATUS_ACTION: Record<VehicleStatus, { icon: LucideIcon; label: string }> = {
  ACTIVE: { icon: CircleCheck, label: "Set active" },
  IN_MAINTENANCE: { icon: Wrench, label: "Send to maintenance" },
  INACTIVE: { icon: CircleOff, label: "Deactivate" },
};

const COLORS: Record<VehicleStatus, { icon: string; button: string }> = {
  ACTIVE: { icon: "bg-emerald-50 text-emerald-700", button: "bg-emerald-600 hover:bg-emerald-700" },
  IN_MAINTENANCE: { icon: "bg-amber-50 text-amber-700", button: "bg-amber-700 hover:bg-amber-800" },
  INACTIVE: { icon: "bg-red-50 text-red-600", button: "bg-red-600 hover:bg-red-700" },
};

function explain({ driver }: Vehicle, status: VehicleStatus) {
  const name = driver && `${driver.firstName} ${driver.lastName}`;
  if (status === "ACTIVE") return name ? `It's back in use, with ${name} as its driver.` : "It's back in use and can be given a driver.";
  if (status === "IN_MAINTENANCE")
    return name ? `${name} stays assigned to it. It can't be given another driver until it's active again.` : "It can't be given a driver until it's active again.";
  return `It's kept in your list but can't be used.${name ? ` ${name} is taken off it.` : ""} You can set it active again at any time.`;
}

interface VehicleStatusDialogProps {
  change: { vehicle: Vehicle; status: VehicleStatus } | null; // null = closed
  onClose: () => void;
}

/** Confirms moving a vehicle to another status, saying what happens to its driver. */
export function VehicleStatusDialog({ change, onClose }: VehicleStatusDialogProps) {
  const { mutate, isPending } = useUpdateVehicleStatus();
  if (!change) return null;

  const { vehicle, status } = change;
  const { icon: Icon, label } = STATUS_ACTION[status];

  return (
    <Dialog open onOpenChange={(open) => !open && !isPending && onClose()}>
      <DialogContent className="gap-0 overflow-hidden rounded-2xl p-0 sm:max-w-md">
        <DialogHeader className="flex-row items-start gap-4 px-7 pt-7 pb-6">
          <span className={cn("flex size-12 shrink-0 items-center justify-center rounded-2xl", COLORS[status].icon)}>
            <Icon className="size-6" />
          </span>
          <div className="grid gap-1.5">
            <DialogTitle className="text-lg">
              {label}: {vehicle.plateNumber}?
            </DialogTitle>
            <DialogDescription className="leading-relaxed">{explain(vehicle, status)}</DialogDescription>
          </div>
        </DialogHeader>
        <DialogFooter className="mx-0 mb-0 rounded-none border-t bg-muted/40 px-7 py-5">
          <Button variant="outline" className="h-11 rounded-xl px-5" disabled={isPending} onClick={onClose}>
            Cancel
          </Button>
          <Button
            className={cn("h-11 rounded-xl bg-none px-5 text-white", COLORS[status].button)}
            disabled={isPending}
            onClick={() => mutate({ id: vehicle.id, status }, { onSuccess: onClose })}
          >
            {isPending && <Loader2 className="size-4 animate-spin" />}
            {label}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
