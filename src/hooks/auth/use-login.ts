import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
import { getErrorCode } from "@/lib/api/get-error-code";
import { getErrorMessage } from "@/lib/api/get-error-message";
import { pendingVerification } from "@/lib/auth/pending-verification";
import { homePath } from "@/lib/auth/home-path";
import { scheduleRefresh } from "@/lib/auth/session";
import { AuthService } from "@/services/auth.service";
import { useAuthStore } from "@/store/auth-store";
import type { LoginPayload } from "@/types/auth";

export function useLogin() {
  const router = useRouter();
  const setSession = useAuthStore((s) => s.setSession);

  return useMutation({
    // Login's user has no package info, so load the full profile (/me) before redirecting.
    mutationFn: async (payload: LoginPayload) => {
      const res = await AuthService.login(payload);
      useAuthStore.getState().setAccessToken(res.accessToken);
      return { ...res, user: await AuthService.me() };
    },
    onSuccess: ({ accessToken, expiresIn, user }) => {
      setSession(accessToken, user);
      scheduleRefresh(expiresIn);
      toast.success("Logged in successfully");
      router.replace(homePath(user));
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
