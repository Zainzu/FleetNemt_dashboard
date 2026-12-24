import { useMutation } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { getErrorMessage } from "@/lib/api/get-error-message";
import { AuthService } from "@/services/auth.service";

/** Checks the password. The code step follows; its pass is kept in memory only. */
export function useAdminLogin() {
  return useMutation({
    mutationFn: AuthService.adminLogin,
    onError: (error) => toast.error(getErrorMessage(error)),
  });
}
