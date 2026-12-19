import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
import { getErrorMessage } from "@/lib/api/get-error-message";
import { pendingVerification } from "@/lib/auth/pending-verification";
import { AuthService } from "@/services/auth.service";

export function useRegister() {
  const router = useRouter();

  return useMutation({
    mutationFn: AuthService.register,
    onSuccess: ({ email }) => {
      pendingVerification.start(email);
      toast.success("Account created. Check your email for the code.");
      router.push("/verify-email");
    },
    onError: (error) => toast.error(getErrorMessage(error)),
  });
}
