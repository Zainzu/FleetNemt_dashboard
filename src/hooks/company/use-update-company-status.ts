import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { getErrorMessage } from "@/lib/api/get-error-message";
import { CompanyService } from "@/services/company.service";
import type { CompanyStatus } from "@/types/company";
import { companyKeys } from "./company-keys";

export function useUpdateCompanyStatus() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, status }: { id: string; status: CompanyStatus }) => CompanyService.updateStatus(id, status),
    onSuccess: (company) => {
      toast.success(`${company.name} ${company.status === "ACTIVE" ? "reactivated" : "suspended"}`);
      return queryClient.invalidateQueries({ queryKey: companyKeys.all });
    },
    onError: (error) => toast.error(getErrorMessage(error)),
  });
}
