import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { getErrorMessage } from "@/lib/api/get-error-message";
import { CompanyService } from "@/services/company.service";
import { companyKeys } from "./company-keys";

export function useResendInvitation(id: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: () => CompanyService.resendInvitation(id),
    onSuccess: ({ adminEmail, invitationEmailSent }) => {
      if (invitationEmailSent) toast.success(`New invitation emailed to ${adminEmail}`);
      else toast.error("The invitation email couldn't be sent. Please try again.");
      return queryClient.invalidateQueries({ queryKey: companyKeys.all });
    },
    onError: (error) => toast.error(getErrorMessage(error)),
  });
}
