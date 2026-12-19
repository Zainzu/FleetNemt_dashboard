import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { DriverService } from "@/services/driver.service";
import type { DriverListParams } from "@/types/driver";
import { driverKeys } from "./driver-keys";

export function useDrivers(params: DriverListParams) {
  return useQuery({
    queryKey: driverKeys.list(params),
    queryFn: () => DriverService.list(params),
    placeholderData: keepPreviousData, // keep the old page on screen while the next loads
  });
}

/** How many drivers are active right now (each one uses a package seat). */
export function useActiveDriverCount() {
  const query = useDrivers({ page: 1, limit: 1, status: "ACTIVE" });
  return query.data?.meta.total;
}
