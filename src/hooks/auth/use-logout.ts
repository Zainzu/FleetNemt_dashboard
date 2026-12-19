import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
import { endSession } from "@/lib/auth/session";
import { AuthService } from "@/services/auth.service";

export function useLogout() {
  const router = useRouter();

  return useMutation({
    mutationFn: AuthService.logout,
    // Log out locally even if the server call fails: the user asked to leave.
    onSettled: () => {
      endSession();
      router.replace("/login");
      toast.success("Logged out");
    },
  });
}
