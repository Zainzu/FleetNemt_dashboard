"use client";

import { CalendarDays, CarFront, Factory, Hash, Loader2 } from "lucide-react";
import { FormField } from "@/components/form/form-field";
import { InputWithIcon } from "@/components/form/input-with-icon";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { useSaveVehicle } from "@/hooks/vehicle/use-save-vehicle";
import type { Vehicle } from "@/types/vehicle";

const INPUT = "h-11 rounded-xl bg-white text-sm";

interface VehicleFormDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  vehicle?: Vehicle; // given = edit, missing = add
}

export function VehicleFormDialog({ open, onOpenChange, vehicle }: VehicleFormDialogProps) {
  const { mutate, isPending } = useSaveVehicle(vehicle?.id);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const text = (key: string) => String(form.get(key) ?? "").trim();
    mutate(
      { plateNumber: text("plateNumber"), make: text("make"), model: text("model"), year: Number(text("year")) },
      { onSuccess: () => onOpenChange(false) },
    );
  };

  return (
    <Dialog open={open} onOpenChange={(next) => !isPending && onOpenChange(next)}>
      <DialogContent className="gap-0 overflow-hidden rounded-2xl p-0 sm:max-w-lg">
        <DialogHeader className="flex-row items-center gap-4 px-7 pt-7">
          <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-linear-to-br from-primary to-brand text-white shadow-md shadow-blue-900/20">
            <CarFront className="size-6" />
          </span>
          <div className="grid gap-1">
            <DialogTitle className="text-lg">{vehicle ? "Edit vehicle" : "Add vehicle"}</DialogTitle>
            <DialogDescription>{vehicle ? "Update the vehicle's details." : "You can give it a driver once it's added."}</DialogDescription>
          </div>
        </DialogHeader>

        {/* key: a fresh form per vehicle, so fields never keep old values */}
        <form key={vehicle?.id ?? "new"} id="vehicle-form" onSubmit={handleSubmit} className="grid gap-5 px-7 py-7 sm:grid-cols-2">
          <FormField label="Plate number" htmlFor="plateNumber">
            <InputWithIcon icon={Hash}>
              <Input id="plateNumber" name="plateNumber" defaultValue={vehicle?.plateNumber} maxLength={20} placeholder="ABC 1234" className={`${INPUT} uppercase placeholder:normal-case`} required />
            </InputWithIcon>
          </FormField>
          <FormField label="Year" htmlFor="year">
            <InputWithIcon icon={CalendarDays}>
              <Input id="year" name="year" type="number" defaultValue={vehicle?.year} min={1950} max={new Date().getFullYear() + 1} placeholder="2024" className={INPUT} required />
            </InputWithIcon>
          </FormField>
          <FormField label="Make" htmlFor="make">
            <InputWithIcon icon={Factory}>
              <Input id="make" name="make" defaultValue={vehicle?.make} maxLength={50} placeholder="Ford" className={INPUT} required />
            </InputWithIcon>
          </FormField>
          <FormField label="Model" htmlFor="model">
            <InputWithIcon icon={CarFront}>
              <Input id="model" name="model" defaultValue={vehicle?.model} maxLength={50} placeholder="Transit" className={INPUT} required />
            </InputWithIcon>
          </FormField>
        </form>

        <DialogFooter className="mx-0 mb-0 rounded-none border-t bg-muted/40 px-7 py-5">
          <Button variant="outline" className="h-11 rounded-xl px-5" disabled={isPending} onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button type="submit" form="vehicle-form" className="h-11 rounded-xl px-5" disabled={isPending}>
            {isPending && <Loader2 className="size-4 animate-spin" />}
            {vehicle ? "Save changes" : "Add vehicle"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
