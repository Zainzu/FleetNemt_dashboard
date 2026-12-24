import { useMutation } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { getErrorCode } from "@/lib/api/get-error-code";
import { getErrorMessage } from "@/lib/api/get-error-message";
import { AuthService } from "@/services/auth.service";
import { useStartSession } from "./use-start-session";

/** Sends the code. After the first setup the recovery codes are shown before the dashboard opens. */
export function useVerifyAdminLogin({ onExpired }: { onExpired: () => void }) {
  const startSession = useStartSession();

  return useMutation({
    mutationFn: async (payload: { mfaToken: string; code: string }) => {
      const login = await AuthService.verifyAdminLogin(payload);
      if (!login.recoveryCodes) await startSession(login);
      return login;
    },
    onError: (error) => {
      toast.error(getErrorMessage(error));
      if (getErrorCode(error) === "MFA_LOGIN_EXPIRED") onExpired();
    },
  });
}
