import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { CompanyService } from "@/services/company.service";
import { companyKeys } from "./company-keys";
import { HISTORY_PAGE_SIZE } from "./use-package-history";

export function useStatusHistory(id: string, page: number) {
  return useQuery({
    queryKey: companyKeys.statusHistory(id, page),
    queryFn: () => CompanyService.statusHistory(id, { page, limit: HISTORY_PAGE_SIZE }),
    placeholderData: keepPreviousData,
  });
}
