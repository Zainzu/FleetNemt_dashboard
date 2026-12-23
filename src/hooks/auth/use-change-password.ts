import { useMutation } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { getErrorMessage } from "@/lib/api/get-error-message";
import { AuthService } from "@/services/auth.service";

export function useChangePassword() {
  return useMutation({
    mutationFn: AuthService.changePassword,
    onSuccess: () => {
      toast.success("Password changed. Your other devices have been signed out.");
    },
    onError: (error) => toast.error(getErrorMessage(error)),
  });
}
