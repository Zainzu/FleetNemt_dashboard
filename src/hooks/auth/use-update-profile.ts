import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { getErrorMessage } from "@/lib/api/get-error-message";
import { AuthService } from "@/services/auth.service";
import { useAuthStore } from "@/store/auth-store";

export function useUpdateProfile() {
  const queryClient = useQueryClient();
  const setUser = useAuthStore((s) => s.setUser);

  return useMutation({
    mutationFn: AuthService.updateProfile,
    onSuccess: (user) => {
      setUser(user); // the header shows the name
      toast.success("Profile updated");
      return queryClient.invalidateQueries(); // lists may show the old name
    },
    onError: (error) => toast.error(getErrorMessage(error)),
  });
}
