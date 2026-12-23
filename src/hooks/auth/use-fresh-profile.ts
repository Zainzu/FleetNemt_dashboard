import { useQuery } from "@tanstack/react-query";
import { AuthService } from "@/services/auth.service";
import { useAuthStore } from "@/store/auth-store";

/**
 * Reloads the profile when the page opens and when the user comes back to the tab, so a package a
 * super admin just paused, extended or cancelled shows without logging in again.
 */
export function useFreshProfile() {
  const setUser = useAuthStore((s) => s.setUser);

  useQuery({
    queryKey: ["profile"],
    queryFn: async () => {
      const user = await AuthService.me();
      setUser(user);
      return user;
    },
    staleTime: 0,
    refetchOnWindowFocus: "always",
  });
}
