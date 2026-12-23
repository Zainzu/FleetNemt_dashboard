import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { getErrorMessage } from "@/lib/api/get-error-message";
import { CompanyService } from "@/services/company.service";
import { companyKeys } from "./company-keys";

export function useCreateCompany() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: CompanyService.create,
    onSuccess: ({ name, adminEmail, invitationEmailSent }) => {
      if (invitationEmailSent) toast.success(`${name} added. An invitation was emailed to ${adminEmail}.`);
      else toast.warning(`${name} was added, but the invitation email couldn't be sent. Resend it from the company's page.`);
      return queryClient.invalidateQueries({ queryKey: companyKeys.all });
    },
    onError: (error) => toast.error(getErrorMessage(error)),
  });
}
