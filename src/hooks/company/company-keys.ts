import type { CompanyListParams } from "@/types/company";

export const companyKeys = {
  all: ["companies"] as const,
  list: (params: CompanyListParams) => [...companyKeys.all, "list", params] as const,
  detail: (id: string) => [...companyKeys.all, "detail", id] as const,
  history: (id: string, page: number) => [...companyKeys.all, "history", id, page] as const,
  subscriptionHistory: (id: string, page: number) => [...companyKeys.all, "subscription-history", id, page] as const,
  statusHistory: (id: string, page: number) => [...companyKeys.all, "status-history", id, page] as const,
};
