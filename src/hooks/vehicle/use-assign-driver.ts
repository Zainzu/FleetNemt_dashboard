import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { getErrorCode } from "@/lib/api/get-error-code";
import { getErrorMessage } from "@/lib/api/get-error-message";
import { VehicleService } from "@/services/vehicle.service";
import { vehicleKeys } from "./vehicle-keys";

/** The vehicle or the driver is taken: the caller asks first, then sends `replace`. */
export const isAlreadyAssigned = (error: unknown) => getErrorCode(error) === "ALREADY_ASSIGNED";

/** Gives a vehicle a driver, or takes the driver off (driverId null). */
export function useAssignDriver(vehicleId: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ driverId, replace }: { driverId: string | null; replace?: boolean }) =>
      VehicleService.assignDriver(vehicleId, driverId, replace),
    onSuccess: ({ plateNumber, driver }) => {
      toast.success(driver ? `${plateNumber} assigned to ${driver.firstName} ${driver.lastName}` : `${plateNumber} has no driver now`);
      return queryClient.invalidateQueries({ queryKey: vehicleKeys.all });
    },
    onError: (error) => {
      if (!isAlreadyAssigned(error)) toast.error(getErrorMessage(error));
    },
  });
}
