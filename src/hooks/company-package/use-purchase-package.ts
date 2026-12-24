import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
import { driverKeys } from "@/hooks/driver/driver-keys";
import { getErrorCode } from "@/lib/api/get-error-code";
import { getErrorMessage } from "@/lib/api/get-error-message";
import { ROLE_HOME } from "@/lib/auth/role-home";
import { makeRoomPath } from "@/lib/plan-fit";
import { AuthService } from "@/services/auth.service";
import { CompanyPackageService } from "@/services/company-package.service";
import { useAuthStore } from "@/store/auth-store";

export function usePurchasePackage() {
  const router = useRouter();
  const queryClient = useQueryClient();
  const setUser = useAuthStore((s) => s.setUser);

  return useMutation({
    // Reload the profile so the package guard sees the new package before we redirect.
    mutationFn: async (packageId: string) => {
      await CompanyPackageService.purchase(packageId);
      return AuthService.me();
    },
    onSuccess: (user) => {
      setUser(user);
      queryClient.invalidateQueries({ queryKey: driverKeys.all });
      toast.success("Package activated");
      router.replace(ROLE_HOME.COMPANY_ADMIN);
    },
    onError: (error, packageId) => {
      toast.error(getErrorMessage(error));
      queryClient.invalidateQueries({ queryKey: driverKeys.all }); // the driver count may be out of date
      if (getErrorCode(error) === "TOO_MANY_ACTIVE_DRIVERS") router.push(makeRoomPath(packageId));
    },
  });
}
