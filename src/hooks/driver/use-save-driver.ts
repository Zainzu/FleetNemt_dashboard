import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { getErrorMessage } from "@/lib/api/get-error-message";
import { DriverService } from "@/services/driver.service";
import type { CreateDriverInput } from "@/types/driver";
import { driverKeys } from "./driver-keys";

/** Creates a driver, or updates one when `id` is given (email is ignored on update). */
export function useSaveDriver(id?: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (input: CreateDriverInput) => {
      if (id) {
        const { firstName, lastName, phone } = input;
        await DriverService.update(id, { firstName, lastName, phone: phone ?? null }); // empty phone clears it
        return null;
      }
      return DriverService.create(input);
    },
    onSuccess: (created) => {
      if (!created) toast.success("Driver updated");
      else if (created.welcomeEmailSent) toast.success(`Driver added. Login details were emailed to ${created.email}.`);
      else toast.warning("Driver added, but the welcome email couldn't be sent.");
      return queryClient.invalidateQueries({ queryKey: driverKeys.all });
    },
    onError: (error) => toast.error(getErrorMessage(error)),
  });
}
