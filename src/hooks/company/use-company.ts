import { useQuery } from "@tanstack/react-query";
import { CompanyService } from "@/services/company.service";
import { companyKeys } from "./company-keys";

export function useCompany(id: string) {
  return useQuery({ queryKey: companyKeys.detail(id), queryFn: () => CompanyService.get(id) });
}
