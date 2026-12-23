import { useQuery } from "@tanstack/react-query";
import { driverKeys } from "@/hooks/driver/driver-keys";
import { CompanyPackageService } from "@/services/company-package.service";

/** Active drivers, to compare with each plan's limit. */
export function useActiveDrivers() {
  return useQuery({ queryKey: driverKeys.activeCount(), queryFn: CompanyPackageService.activeDrivers });
}
