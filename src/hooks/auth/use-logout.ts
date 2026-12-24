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
      const { user, startLoading } = useAuthStore.getState();
      if (user?.impersonation) {
        // Back to the super admin login, not the company's, with nothing of the company in memory.
        startLoading();
        window.location.replace(loginPathOf("SUPER_ADMIN"));
        return;
      }
      const loginPath = redirectTo ?? loginPathOf(user?.role);
      endSession();
      router.replace(loginPath);
      toast.success("Logged out");
    },
  });
}
