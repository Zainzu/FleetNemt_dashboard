"use client";

import { Loader2, UserCheck, UserX } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { useUpdateDriverStatus } from "@/hooks/driver/use-update-driver-status";
import { cn } from "@/lib/utils";
import type { Driver } from "@/types/driver";

interface DriverStatusDialogProps {
  driver: Driver | null; // null = closed
  onClose: () => void;
}

/** Confirms deactivating an active driver, or activating an inactive one. */
export function DriverStatusDialog({ driver, onClose }: DriverStatusDialogProps) {
  const { mutate, isPending } = useUpdateDriverStatus();
  const deactivating = driver?.status === "ACTIVE";
  const Icon = deactivating ? UserX : UserCheck;
  const name = driver ? `${driver.firstName} ${driver.lastName}` : "";

  const confirm = () =>
    driver && mutate({ id: driver.id, status: deactivating ? "BLOCKED" : "ACTIVE" }, { onSuccess: onClose });

  return (
    <Dialog open={!!driver} onOpenChange={(open) => !open && !isPending && onClose()}>
      <DialogContent className="gap-0 overflow-hidden rounded-2xl p-0 sm:max-w-md">
        <DialogHeader className="flex-row items-start gap-4 px-7 pt-7 pb-6">
          <span
            className={cn(
              "flex size-12 shrink-0 items-center justify-center rounded-2xl",
              deactivating ? "bg-red-50 text-red-600" : "bg-emerald-50 text-emerald-700",
            )}
          >
            <Icon className="size-6" />
          </span>
          <div className="grid gap-1.5">
            <DialogTitle className="text-lg">{deactivating ? `Deactivate ${name}?` : `Activate ${name}?`}</DialogTitle>
            <DialogDescription className="leading-relaxed">
              {deactivating
                ? `They're logged out of the app right away and can't log in until you activate them. This frees up a driver seat${driver?.vehicle ? ` and their vehicle, ${driver.vehicle.plateNumber}` : ""}.`
                : "They can log in to the app again. This uses one driver seat from your package."}
            </DialogDescription>
          </div>
        </DialogHeader>

        <DialogFooter className="mx-0 mb-0 rounded-none border-t bg-muted/40 px-7 py-5">
          <Button variant="outline" className="h-11 rounded-xl px-5" disabled={isPending} onClick={onClose}>
            Cancel
          </Button>
          <Button
            className={cn(
              "h-11 rounded-xl bg-none px-5 text-white",
              deactivating ? "bg-red-600 hover:bg-red-700" : "bg-emerald-600 hover:bg-emerald-700",
            )}
            disabled={isPending}
            onClick={confirm}
          >
            {isPending && <Loader2 className="size-4 animate-spin" />}
            {deactivating ? "Deactivate" : "Activate"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
