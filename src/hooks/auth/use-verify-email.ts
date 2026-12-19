import { useMutation } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { getErrorMessage } from "@/lib/api/get-error-message";
import { pendingVerification } from "@/lib/auth/pending-verification";
import { AuthService } from "@/services/auth.service";

export function useVerifyEmail() {
  return useMutation({
    mutationFn: AuthService.verifyEmail,
    onSuccess: () => {
      pendingVerification.clear();
      toast.success("Email verified");
      // Next step: setSession + scheduleRefresh + redirect to /company/dashboard
      // (the backend already logged the user in and set the refresh cookie).
    },
    onError: (error) => toast.error(getErrorMessage(error)),
  });
}
