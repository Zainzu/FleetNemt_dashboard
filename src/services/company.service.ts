import { api } from "@/lib/api/client";
import type { ApiPaginated, ApiSuccess } from "@/types/api";
import type {
  CompanyDetail,
  CompanyListItem,
  CompanyListParams,
  CompanyStatus,
  CompanyStatusChange,
  CreateCompanyInput,
  InvitationResult,
  PackageHistoryItem,
  SubscriptionChange,
  UpdateCompanyInput,
  UpdateSubscriptionInput,
} from "@/types/company";
import type { PurchasedPackage } from "@/types/company-package";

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

  /** Starts a package for the company now and replaces the one it has. */
  async activatePackage(id: string, packageId: string) {
    const { data } = await api.post<ApiSuccess<PurchasedPackage>>(`/companies/${id}/packages`, { packageId });
    return data.data;
  },

  /** Extends, pauses, resumes or cancels the company's current package. */
  async updateSubscription(id: string, input: UpdateSubscriptionInput) {
    await api.patch(`/companies/${id}/subscription`, input);
  },

  async subscriptionHistory(id: string, params: { page: number; limit: number }) {
    const { data } = await api.get<ApiPaginated<SubscriptionChange>>(`/companies/${id}/subscription-history`, { params });
    return { items: data.data, meta: data.meta };
  },

  async statusHistory(id: string, params: { page: number; limit: number }) {
    const { data } = await api.get<ApiPaginated<CompanyStatusChange>>(`/companies/${id}/status-history`, { params });
    return { items: data.data, meta: data.meta };
  },

  /** Creates the company and emails its admin a link to set their password. */
  async create(input: CreateCompanyInput) {
    const { data } = await api.post<ApiSuccess<InvitationResult & { id: string; name: string }>>("/companies", input);
    return data.data;
  },

  async update(id: string, input: UpdateCompanyInput) {
    const { data } = await api.patch<ApiSuccess<{ id: string; name: string }>>(`/companies/${id}`, input);
    return data.data;
  },

  /** A company admin edits their own company. */
  async updateMine(input: UpdateCompanyInput) {
    const { data } = await api.patch<ApiSuccess<{ id: string; name: string; address: string }>>("/companies/mine", input);
    return data.data;
  },

  /** Emails the pending admin a new link; the old one stops working. */
  async resendInvitation(id: string) {
    const { data } = await api.post<ApiSuccess<InvitationResult>>(`/companies/${id}/invitation`);
    return data.data;
  },

  /** Anything but ACTIVE blocks the company's users on their next request. */
  async updateStatus(id: string, status: CompanyStatus, reason?: string) {
    const { data } = await api.patch<ApiSuccess<{ id: string; name: string; status: CompanyStatus }>>(
      `/companies/${id}/status`,
      { status, reason },
    );
    return data.data;
  },
};
