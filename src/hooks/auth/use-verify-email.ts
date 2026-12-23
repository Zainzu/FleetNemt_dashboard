import { useMutation } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { getErrorMessage } from "@/lib/api/get-error-message";
import { pendingVerification } from "@/lib/auth/pending-verification";
import { AuthService } from "@/services/auth.service";
import type { VerifyEmailPayload } from "@/types/auth";
import { useStartSession } from "./use-start-session";

export function useVerifyEmail() {
  const startSession = useStartSession();

  return useMutation({
    // Verifying also logs the user in.
    mutationFn: async (payload: VerifyEmailPayload) => startSession(await AuthService.verifyEmail(payload)),
    onSuccess: () => {
      pendingVerification.clear();
      toast.success("Email verified");
    },
    onError: (error) => toast.error(getErrorMessage(error)),
  });
}
