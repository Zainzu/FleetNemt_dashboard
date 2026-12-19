import { api } from "@/lib/api/client";
import type { ApiPaginated, ApiSuccess } from "@/types/api";
import type {
  CompanyDetail,
  CompanyListItem,
  CompanyListParams,
  CompanyStatus,
  PackageHistoryItem,
} from "@/types/company";

export const CompanyService = {
  async list(params: CompanyListParams) {
    const { data } = await api.get<ApiPaginated<CompanyListItem>>("/companies", { params });
    return { items: data.data, meta: data.meta };
  },

  async get(id: string) {
    const { data } = await api.get<ApiSuccess<CompanyDetail>>(`/companies/${id}`);
    return data.data;
  },

  async packageHistory(id: string, params: { page: number; limit: number }) {
    const { data } = await api.get<ApiPaginated<PackageHistoryItem>>(`/companies/${id}/packages`, { params });
    return { items: data.data, meta: data.meta };
  },

  /** SUSPENDED blocks the company's users on their next request; ACTIVE lets them back in. */
  async updateStatus(id: string, status: CompanyStatus) {
    const { data } = await api.patch<ApiSuccess<{ id: string; name: string; status: CompanyStatus }>>(
      `/companies/${id}/status`,
      { status },
    );
    return data.data;
  },
};
