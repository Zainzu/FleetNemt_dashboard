import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { getErrorMessage } from "@/lib/api/get-error-message";
import { VEHICLE_STATUS } from "@/lib/vehicle-status";
import { VehicleService } from "@/services/vehicle.service";
import type { VehicleStatus } from "@/types/vehicle";
import { vehicleKeys } from "./vehicle-keys";

export function useUpdateVehicleStatus() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, status }: { id: string; status: VehicleStatus }) => VehicleService.updateStatus(id, status),
    onSuccess: ({ plateNumber, status }) => {
      toast.success(`${plateNumber} is now ${VEHICLE_STATUS[status].label.toLowerCase()}`);
      return queryClient.invalidateQueries({ queryKey: vehicleKeys.all });
    },
    onError: (error) => toast.error(getErrorMessage(error)),
  });
}
