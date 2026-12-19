import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { CompanyService } from "@/services/company.service";
import { companyKeys } from "./company-keys";

export const HISTORY_PAGE_SIZE = 10;

export function usePackageHistory(id: string, page: number) {
  return useQuery({
    queryKey: companyKeys.history(id, page),
    queryFn: () => CompanyService.packageHistory(id, { page, limit: HISTORY_PAGE_SIZE }),
    placeholderData: keepPreviousData,
  });
}
