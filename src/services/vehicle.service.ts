import { api } from "@/lib/api/client";
import type { ApiPaginated, ApiSuccess } from "@/types/api";
import type { SaveVehicleInput, Vehicle, VehicleCounts, VehicleListParams, VehicleStatus } from "@/types/vehicle";

export const VehicleService = {
  async list(params: VehicleListParams) {
    const { data } = await api.get<ApiPaginated<Vehicle>>("/vehicles", { params });
    return { items: data.data, meta: data.meta };
  },

  /** The company's own vehicles, or everyone's for a super admin. */
  async counts() {
    const { data } = await api.get<ApiSuccess<VehicleCounts>>("/vehicles/counts");
    return data.data;
  },

  async create(input: SaveVehicleInput) {
    const { data } = await api.post<ApiSuccess<Vehicle>>("/vehicles", input);
    return data.data;
  },

  async update(id: string, input: SaveVehicleInput) {
    const { data } = await api.patch<ApiSuccess<Vehicle>>(`/vehicles/${id}`, input);
    return data.data;
  },

  /** INACTIVE takes the driver off the vehicle. */
  async updateStatus(id: string, status: VehicleStatus) {
    const { data } = await api.patch<ApiSuccess<Vehicle>>(`/vehicles/${id}/status`, { status });
    return data.data;
  },

  /** driverId null takes the driver off. Without `replace`, 409 ALREADY_ASSIGNED if either is taken. */
  async assignDriver(id: string, driverId: string | null, replace?: boolean) {
    const { data } = await api.patch<ApiSuccess<Vehicle>>(`/vehicles/${id}/driver`, { driverId, replace });
    return data.data;
  },
};
