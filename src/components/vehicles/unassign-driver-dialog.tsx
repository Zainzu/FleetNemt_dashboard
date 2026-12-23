"use client";

import { Loader2, UserRoundX } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { useAssignDriver } from "@/hooks/vehicle/use-assign-driver";
import type { Vehicle } from "@/types/vehicle";

/** Confirms taking the driver off a vehicle. */
export function UnassignDriverDialog({ vehicle, onClose }: { vehicle: Vehicle; onClose: () => void }) {
  const { mutate, isPending } = useAssignDriver(vehicle.id);
  const name = vehicle.driver && `${vehicle.driver.firstName} ${vehicle.driver.lastName}`;

  return (
    <Dialog open onOpenChange={(open) => !open && !isPending && onClose()}>
      <DialogContent className="gap-0 overflow-hidden rounded-2xl p-0 sm:max-w-md">
        <DialogHeader className="flex-row items-start gap-4 px-7 pt-7 pb-6">
          <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-red-50 text-red-600">
            <UserRoundX className="size-6" />
          </span>
          <div className="grid gap-1.5">
            <DialogTitle className="text-lg">
              Take {name} off {vehicle.plateNumber}?
            </DialogTitle>
            <DialogDescription className="leading-relaxed">The vehicle and the driver are both free to be assigned again.</DialogDescription>
          </div>
        </DialogHeader>
        <DialogFooter className="mx-0 mb-0 rounded-none border-t bg-muted/40 px-7 py-5">
          <Button variant="outline" className="h-11 rounded-xl px-5" disabled={isPending} onClick={onClose}>
            Cancel
          </Button>
          <Button className="h-11 rounded-xl bg-red-600 bg-none px-5 text-white hover:bg-red-700" disabled={isPending} onClick={() => mutate({ driverId: null }, { onSuccess: onClose })}>
            {isPending && <Loader2 className="size-4 animate-spin" />}
            Unassign
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
