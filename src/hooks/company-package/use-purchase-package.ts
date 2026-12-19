import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
import { getErrorMessage } from "@/lib/api/get-error-message";
import { ROLE_HOME } from "@/lib/auth/role-home";
import { AuthService } from "@/services/auth.service";
import { CompanyPackageService } from "@/services/company-package.service";
import { useAuthStore } from "@/store/auth-store";

export function usePurchasePackage() {
  const router = useRouter();
  const setUser = useAuthStore((s) => s.setUser);

  return useMutation({
    // Reload the profile so the package guard sees the new package before we redirect.
    mutationFn: async (packageId: string) => {
      await CompanyPackageService.purchase(packageId);
      return AuthService.me();
    },
    onSuccess: (user) => {
      setUser(user);
      toast.success("Package activated");
      router.replace(ROLE_HOME.COMPANY_ADMIN);
    },
    onError: (error) => toast.error(getErrorMessage(error)),
  });
}
