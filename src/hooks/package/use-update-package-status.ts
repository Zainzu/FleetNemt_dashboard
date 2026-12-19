import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { getErrorMessage } from "@/lib/api/get-error-message";
import { PackageService } from "@/services/package.service";
import type { PackageStatus } from "@/types/package";
import { packageKeys } from "./package-keys";

export function useUpdatePackageStatus() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, status }: { id: string; status: PackageStatus }) =>
      PackageService.updateStatus(id, status),
    onSuccess: (pkg) => {
      toast.success(`${pkg.name} is now ${pkg.status === "ACTIVE" ? "active" : "inactive"}`);
      return queryClient.invalidateQueries({ queryKey: packageKeys.all });
    },
    onError: (error) => toast.error(getErrorMessage(error)),
  });
}
