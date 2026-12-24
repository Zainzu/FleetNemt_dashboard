import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { getErrorMessage } from "@/lib/api/get-error-message";
import { MfaService } from "@/services/mfa.service";

const KEY = ["mfa"];
const onError = (error: unknown) => toast.error(getErrorMessage(error));

export function useMfaStatus() {
  return useQuery({ queryKey: KEY, queryFn: MfaService.status });
}

export function useChangePhone() {
  const queryClient = useQueryClient();
  // A recovery code may have been used up.
  return useMutation({ mutationFn: MfaService.changePhone, onError, onSuccess: () => queryClient.invalidateQueries({ queryKey: KEY }) });
}

export function useConfirmPhone() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: MfaService.confirmPhone,
    onError,
    onSuccess: () => {
      toast.success("Authenticator app changed. Your other devices have been signed out.");
      return queryClient.invalidateQueries({ queryKey: KEY });
    },
  });
}

export function useRenewRecoveryCodes() {
  const queryClient = useQueryClient();
  return useMutation({ mutationFn: MfaService.renewRecoveryCodes, onError, onSuccess: () => queryClient.invalidateQueries({ queryKey: KEY }) });
}
