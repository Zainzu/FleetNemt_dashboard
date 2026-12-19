import type { CompanyListParams } from "@/types/company";

export const companyKeys = {
  all: ["companies"] as const,
  list: (params: CompanyListParams) => [...companyKeys.all, "list", params] as const,
  detail: (id: string) => [...companyKeys.all, "detail", id] as const,
  history: (id: string, page: number) => [...companyKeys.all, "history", id, page] as const,
};
