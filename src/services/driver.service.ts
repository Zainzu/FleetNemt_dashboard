import { api } from "@/lib/api/client";
import type { ApiPaginated, ApiSuccess } from "@/types/api";
import type { CreateDriverInput, Driver, DriverListParams, DriverStatus, UpdateDriverInput } from "@/types/driver";

export const DriverService = {
  async list(params: DriverListParams) {
    const { data } = await api.get<ApiPaginated<Driver>>("/drivers", { params });
    return { items: data.data, meta: data.meta };
  },

  /** Creates an active driver; the backend emails them a temporary password. */
  async create(input: CreateDriverInput) {
    const { data } = await api.post<ApiSuccess<Driver & { welcomeEmailSent: boolean }>>("/drivers", input);
    return data.data;
  },

  async update(id: string, input: UpdateDriverInput) {
    const { data } = await api.patch<ApiSuccess<Driver>>(`/drivers/${id}`, input);
    return data.data;
  },

  /** ACTIVE needs a free seat in the package; BLOCKED logs the driver out everywhere. */
  async updateStatus(id: string, status: DriverStatus) {
    const { data } = await api.patch<ApiSuccess<Driver>>(`/drivers/${id}/status`, { status });
    return data.data;
  },
};
