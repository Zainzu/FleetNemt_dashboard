import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { getErrorMessage } from "@/lib/api/get-error-message";
import { CompanyService } from "@/services/company.service";
import { companyKeys } from "./company-keys";

export function useActivatePackage({ id, name }: { id: string; name: string }) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (packageId: string) => CompanyService.activatePackage(id, packageId),
    onSuccess: ({ packageName, deactivatedDrivers: count }) => {
      toast.success(`${packageName} activated for ${name}`);
      if (count) toast.warning(`${count} ${count === 1 ? "driver was" : "drivers were"} deactivated to fit the package.`);
    },
    onError: (error) => toast.error(getErrorMessage(error)),
    onSettled: () => queryClient.invalidateQueries({ queryKey: companyKeys.all }),
  });
}
