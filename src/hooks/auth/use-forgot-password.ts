import { useMutation } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { getErrorMessage } from "@/lib/api/get-error-message";
import { AuthService } from "@/services/auth.service";

export function useForgotPassword() {
  return useMutation({
    mutationFn: AuthService.forgotPassword,
    onError: (error) => toast.error(getErrorMessage(error)),
  });
}
