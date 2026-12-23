import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { getErrorMessage } from "@/lib/api/get-error-message";
import { CompanyService } from "@/services/company.service";
import type { UpdateSubscriptionInput } from "@/types/company";
import { companyKeys } from "./company-keys";

export function useUpdateSubscription({ id, name }: { id: string; name: string }) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (input: UpdateSubscriptionInput) => CompanyService.updateSubscription(id, input),
    onSuccess: (_, { action }) => toast.success(`${name}: subscription ${action.toLowerCase()}`),
    onError: (error) => toast.error(getErrorMessage(error)),
    onSettled: () => queryClient.invalidateQueries({ queryKey: companyKeys.all }), // on failure too: the page was out of date
  });
}
