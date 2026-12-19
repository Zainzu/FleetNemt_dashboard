import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { CompanyService } from "@/services/company.service";
import type { CompanyListParams } from "@/types/company";
import { companyKeys } from "./company-keys";

export function useCompanies(params: CompanyListParams) {
  return useQuery({
    queryKey: companyKeys.list(params),
    queryFn: () => CompanyService.list(params),
    placeholderData: keepPreviousData, // keep the old page on screen while the next loads
  });
}
