"use client";

import { Loader2, Search, TriangleAlert, UserRoundCheck } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { useDrivers } from "@/hooks/driver/use-drivers";
import { useDebouncedValue } from "@/hooks/use-debounced-value";
import { isAlreadyAssigned, useAssignDriver } from "@/hooks/vehicle/use-assign-driver";
import { getErrorMessage } from "@/lib/api/get-error-message";
import type { Vehicle } from "@/types/vehicle";

const SHOWN = 20; // more than this: search

interface AssignDriverDialogProps {
  vehicle: Vehicle;
  onClose: () => void;
}

/** Picks the vehicle's driver. If the driver or the vehicle is taken, it asks before moving them. */
export function AssignDriverDialog({ vehicle, onClose }: AssignDriverDialogProps) {
  const [term, setTerm] = useState("");
  const search = useDebouncedValue(term.trim());
  const [driverId, setDriverId] = useState(vehicle.driver?.id);
  const drivers = useDrivers({ page: 1, limit: SHOWN, search: search || undefined, status: "ACTIVE" });
  const { mutate, isPending, error, reset } = useAssignDriver(vehicle.id);
  const taken = isAlreadyAssigned(error);
  const more = (drivers.data?.meta.total ?? 0) - SHOWN;

  const pick = (id: string) => {
    setDriverId(id);
    reset(); // the warning was about the driver picked before
  };

  return (
    <Dialog open onOpenChange={(open) => !open && !isPending && onClose()}>
      <DialogContent className="gap-0 overflow-hidden rounded-2xl p-0 sm:max-w-lg">
        <DialogHeader className="flex-row items-center gap-4 px-7 pt-7">
          <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-linear-to-br from-primary to-brand text-white shadow-md shadow-blue-900/20">
            <UserRoundCheck className="size-6" />
          </span>
          <div className="grid gap-1">
            <DialogTitle className="text-lg">Driver of {vehicle.plateNumber}</DialogTitle>
            <DialogDescription>Each vehicle has one driver, and each driver one vehicle.</DialogDescription>
          </div>
        </DialogHeader>

        <div className="px-7 py-6">
          <div className="relative">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={term}
              onChange={(e) => setTerm(e.target.value)}
              maxLength={100}
              placeholder="Search active drivers"
              aria-label="Search active drivers"
              className="h-10 rounded-xl bg-white pl-10"
            />
          </div>

          <div role="radiogroup" aria-label="Driver" className="mt-3 max-h-64 overflow-y-auto rounded-xl border border-border/70">
            {drivers.isPending ? (
              <p role="status" className="flex justify-center p-6">
                <Loader2 aria-label="Loading drivers" className="size-5 animate-spin text-muted-foreground" />
              </p>
            ) : drivers.isError ? (
              <p className="p-6 text-center text-sm text-muted-foreground">Couldn&apos;t load drivers. Close this and try again.</p>
            ) : drivers.data.items.length === 0 ? (
              <p className="p-6 text-center text-sm text-muted-foreground">{search ? "No matching active drivers." : "You have no active drivers yet."}</p>
            ) : (
              drivers.data.items.map((driver) => (
                <label key={driver.id} className="flex cursor-pointer items-center gap-3 border-b border-border/60 px-4 py-3 text-sm last:border-b-0 hover:bg-accent/40 has-checked:bg-accent">
                  <input type="radio" name="driver" checked={driverId === driver.id} onChange={() => pick(driver.id)} className="size-4 shrink-0 accent-primary" />
                  <span className="min-w-0 flex-1">
                    <span className="block truncate font-medium">
                      {driver.firstName} {driver.lastName}
                    </span>
                    <span className="block truncate text-xs text-muted-foreground">{driver.email}</span>
                  </span>
                  <span className="shrink-0 text-xs text-muted-foreground">{driver.vehicle ? `Drives ${driver.vehicle.plateNumber}` : "No vehicle"}</span>
                </label>
              ))
            )}
          </div>
          {more > 0 && <p className="mt-2 text-xs text-muted-foreground">{more} more. Search to find them.</p>}

          {taken && (
            <p role="alert" className="mt-4 flex gap-3 rounded-xl bg-amber-50 p-4 text-sm text-amber-900 ring-1 ring-amber-600/20 ring-inset">
              <TriangleAlert className="size-5 shrink-0 text-amber-600" />
              <span>{getErrorMessage(error)} Move them anyway? The earlier assignment ends now.</span>
            </p>
          )}
        </div>

        <DialogFooter className="mx-0 mb-0 rounded-none border-t bg-muted/40 px-7 py-5">
          <Button variant="outline" className="h-11 rounded-xl px-5" disabled={isPending} onClick={onClose}>
            Cancel
          </Button>
          <Button
            className="h-11 rounded-xl px-5"
            disabled={isPending || !driverId || driverId === vehicle.driver?.id}
            onClick={() => driverId && mutate({ driverId, replace: taken || undefined }, { onSuccess: onClose })}
          >
            {isPending && <Loader2 className="size-4 animate-spin" />}
            {taken ? "Yes, move" : "Assign driver"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
