import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
import { driverKeys } from "@/hooks/driver/driver-keys";
import { getErrorMessage } from "@/lib/api/get-error-message";
import { ROLE_HOME } from "@/lib/auth/role-home";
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
      const { deactivatedDrivers } = await CompanyPackageService.purchase(packageId);
      return { deactivatedDrivers, user: await AuthService.me() };
    },
    onSuccess: ({ deactivatedDrivers: count, user }) => {
      setUser(user);
      queryClient.invalidateQueries({ queryKey: driverKeys.all });
      toast.success("Package activated");
      if (!count) {
        router.replace(ROLE_HOME.COMPANY_ADMIN);
        return;
      }
      // Show who was picked, so the admin can swap drivers.
      toast.warning(
        `${count} ${count === 1 ? "driver was" : "drivers were"} deactivated to fit your package. To swap drivers, deactivate one and activate another.`,
        { autoClose: false },
      );
      router.replace("/company/drivers?status=BLOCKED");
    },
    onError: (error) => {
      toast.error(getErrorMessage(error));
      queryClient.invalidateQueries({ queryKey: driverKeys.all }); // the driver count may be out of date
    },
  });
}
