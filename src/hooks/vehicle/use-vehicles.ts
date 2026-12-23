import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { VehicleService } from "@/services/vehicle.service";
import type { VehicleListParams } from "@/types/vehicle";
import { vehicleKeys } from "./vehicle-keys";

export function useVehicles(params: VehicleListParams) {
  return useQuery({
    queryKey: vehicleKeys.list(params),
    queryFn: () => VehicleService.list(params),
    placeholderData: keepPreviousData, // keep the old page on screen while the next loads
  });
}

export function useVehicleCounts() {
  return useQuery({ queryKey: vehicleKeys.counts(), queryFn: VehicleService.counts });
}
