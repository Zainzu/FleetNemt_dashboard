import type { DriverListParams } from "@/types/driver";

export const driverKeys = {
  all: ["drivers"] as const,
  list: (params: DriverListParams) => [...driverKeys.all, "list", params] as const,
  activeCount: () => [...driverKeys.all, "active-count"] as const,
};
