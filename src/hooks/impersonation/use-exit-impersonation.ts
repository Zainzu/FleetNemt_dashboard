import { useMutation } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { getErrorMessage } from "@/lib/api/get-error-message";
import { switchMode } from "@/lib/auth/switch-mode";
import { ImpersonationService } from "@/services/impersonation.service";

export function useExitImpersonation() {
  return useMutation({
    mutationFn: ImpersonationService.exit,
    onSuccess: switchMode,
    onError: (error) => toast.error(getErrorMessage(error)),
  });
}
