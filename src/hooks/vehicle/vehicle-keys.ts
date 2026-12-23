import type { VehicleListParams } from "@/types/vehicle";

export const vehicleKeys = {
  all: ["vehicles"] as const,
  list: (params: VehicleListParams) => [...vehicleKeys.all, "list", params] as const,
  counts: () => [...vehicleKeys.all, "counts"] as const,
};
