import { useMutation } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { getErrorMessage } from "@/lib/api/get-error-message";
import { AuthService } from "@/services/auth.service";
import type { AcceptInvitationPayload } from "@/types/auth";
import { useStartSession } from "./use-start-session";

export function useAcceptInvitation() {
  const startSession = useStartSession();

  return useMutation({
    mutationFn: async (payload: AcceptInvitationPayload) => startSession(await AuthService.acceptInvitation(payload)),
    onSuccess: () => {
      toast.success("Password set. Welcome to FleetNemt!");
    },
    onError: (error) => toast.error(getErrorMessage(error)),
  });
}
