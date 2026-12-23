import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { getErrorMessage } from "@/lib/api/get-error-message";
import { VehicleService } from "@/services/vehicle.service";
import type { SaveVehicleInput } from "@/types/vehicle";
import { vehicleKeys } from "./vehicle-keys";

/** Adds a vehicle, or updates one when `id` is given. */
export function useSaveVehicle(id?: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (input: SaveVehicleInput) => (id ? VehicleService.update(id, input) : VehicleService.create(input)),
    onSuccess: ({ plateNumber }) => {
      toast.success(id ? `${plateNumber} updated` : `${plateNumber} added`);
      return queryClient.invalidateQueries({ queryKey: vehicleKeys.all });
    },
    onError: (error) => toast.error(getErrorMessage(error)),
  });
}
