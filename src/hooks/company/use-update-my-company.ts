import { useMutation } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { getErrorMessage } from "@/lib/api/get-error-message";
import { CompanyService } from "@/services/company.service";
import { useAuthStore } from "@/store/auth-store";

export function useUpdateMyCompany() {
  return useMutation({
    mutationFn: CompanyService.updateMine,
    onSuccess: ({ name, address }) => {
      const { user, setUser } = useAuthStore.getState();
      if (user?.company) setUser({ ...user, company: { ...user.company, name, address } }); // the sidebar shows the name
      toast.success("Company updated");
    },
    onError: (error) => toast.error(getErrorMessage(error)),
  });
}
