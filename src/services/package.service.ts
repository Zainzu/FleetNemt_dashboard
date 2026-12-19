import { api } from "@/lib/api/client";
import type { ApiPaginated, ApiSuccess } from "@/types/api";
import type { Package, PackageInput, PackageListParams, PackageStatus } from "@/types/package";

export const PackageService = {
  async list(params: PackageListParams) {
    const { data } = await api.get<ApiPaginated<Package>>("/packages", { params });
    return { items: data.data, meta: data.meta };
  },

  async create(input: PackageInput) {
    const { data } = await api.post<ApiSuccess<Package>>("/packages", input);
    return data.data;
  },

  async update(id: string, input: Partial<PackageInput>) {
    const { data } = await api.patch<ApiSuccess<Package>>(`/packages/${id}`, input);
    return data.data;
  },

  async updateStatus(id: string, status: PackageStatus) {
    const { data } = await api.patch<ApiSuccess<Package>>(`/packages/${id}/status`, { status });
    return data.data;
  },
};
