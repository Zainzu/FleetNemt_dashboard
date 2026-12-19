import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { getErrorMessage } from "@/lib/api/get-error-message";
import { PackageService } from "@/services/package.service";
import type { PackageInput } from "@/types/package";
import { packageKeys } from "./package-keys";

/** Creates when no id is given, updates otherwise. */
export function useSavePackage(id?: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (input: PackageInput) =>
      id ? PackageService.update(id, input) : PackageService.create(input),
    onSuccess: () => {
      toast.success(id ? "Package updated" : "Package created");
      return queryClient.invalidateQueries({ queryKey: packageKeys.all });
    },
    onError: (error) => toast.error(getErrorMessage(error)),
  });
}
