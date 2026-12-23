import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { getErrorMessage } from "@/lib/api/get-error-message";
import { CompanyService } from "@/services/company.service";
import type { UpdateCompanyInput } from "@/types/company";
import { companyKeys } from "./company-keys";

export function useUpdateCompany(id: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (input: UpdateCompanyInput) => CompanyService.update(id, input),
    onSuccess: ({ name }) => {
      toast.success(`${name} updated`);
      return queryClient.invalidateQueries({ queryKey: companyKeys.all });
    },
    onError: (error) => toast.error(getErrorMessage(error)),
  });
}
