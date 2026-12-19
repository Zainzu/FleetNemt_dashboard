import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { getErrorMessage } from "@/lib/api/get-error-message";
import { DriverService } from "@/services/driver.service";
import type { DriverStatus } from "@/types/driver";
import { driverKeys } from "./driver-keys";

export function useUpdateDriverStatus() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, status }: { id: string; status: DriverStatus }) => DriverService.updateStatus(id, status),
    onSuccess: (driver) => {
      const name = `${driver.firstName} ${driver.lastName}`;
      toast.success(driver.status === "ACTIVE" ? `${name} is active again` : `${name} deactivated`);
      return queryClient.invalidateQueries({ queryKey: driverKeys.all });
    },
    onError: (error) => toast.error(getErrorMessage(error)),
  });
}
