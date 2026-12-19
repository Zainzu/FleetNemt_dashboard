import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
import { getErrorCode } from "@/lib/api/get-error-code";
import { getErrorMessage } from "@/lib/api/get-error-message";
import { pendingVerification, RESEND_COOLDOWN_SECONDS } from "@/lib/auth/pending-verification";
import { AuthService } from "@/services/auth.service";

/** `onCooldown(seconds)` restarts the resend timer: after a send, or when the server says to wait. */
export function useResendCode(onCooldown: (seconds: number) => void) {
  const router = useRouter();

  return useMutation({
    mutationFn: AuthService.resendVerification,
    onSuccess: () => {
      onCooldown(RESEND_COOLDOWN_SECONDS);
      toast.success("A new code has been sent");
    },
    onError: (error) => {
      const message = getErrorMessage(error);
      toast.error(message);

      if (getErrorCode(error) === "EMAIL_ALREADY_VERIFIED") {
        pendingVerification.clear();
        router.replace("/login");
        return;
      }
      // 429 "Please wait 42 seconds…": sync the timer with the server
      const wait = Number(message.match(/wait (\d+) seconds/)?.[1]);
      if (wait) onCooldown(wait);
    },
  });
}
