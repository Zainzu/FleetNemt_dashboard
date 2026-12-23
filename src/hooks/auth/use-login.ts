import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
import type { AuthPortal } from "@/components/auth/auth-intro";
import { getErrorCode } from "@/lib/api/get-error-code";
import { getErrorMessage } from "@/lib/api/get-error-message";
import { pendingVerification } from "@/lib/auth/pending-verification";
import { AuthService } from "@/services/auth.service";
import type { LoginPayload } from "@/types/auth";
import { useStartSession } from "./use-start-session";

export function useLogin(portal: AuthPortal) {
  const router = useRouter();
  const startSession = useStartSession();

  return useMutation({
    mutationFn: async (payload: LoginPayload) => startSession(await AuthService.login(portal, payload)),
    onSuccess: () => {
      toast.success("Logged in successfully");
    },
    onError: (error, { email }) => {
      if (getErrorCode(error) === "EMAIL_NOT_VERIFIED") {
        pendingVerification.start(email); // the backend just emailed a code
        toast.info(getErrorMessage(error));
        router.push("/verify-email");
        return;
      }
      toast.error(getErrorMessage(error));
    },
  });
}
