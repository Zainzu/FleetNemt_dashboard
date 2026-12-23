import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
import { loginPathOf } from "@/lib/auth/login-path";
import { endSession } from "@/lib/auth/session";
import { AuthService } from "@/services/auth.service";
import { useAuthStore } from "@/store/auth-store";

/** Ends on the user's own login page, or on `redirectTo`. */
export function useLogout(redirectTo?: string) {
  const router = useRouter();

  return useMutation({
    mutationFn: AuthService.logout,
    // Log out locally even if the server call fails: the user asked to leave.
    onSettled: () => {
      const loginPath = redirectTo ?? loginPathOf(useAuthStore.getState().user?.role);
      endSession();
      router.replace(loginPath);
      toast.success("Logged out");
    },
  });
}
