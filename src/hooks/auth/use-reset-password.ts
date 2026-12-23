import { useMutation } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { getErrorMessage } from "@/lib/api/get-error-message";
import { AuthService } from "@/services/auth.service";

export function useResetPassword() {
  return useMutation({
    mutationFn: AuthService.resetPassword,
    onError: (error) => toast.error(getErrorMessage(error)),
  });
}
