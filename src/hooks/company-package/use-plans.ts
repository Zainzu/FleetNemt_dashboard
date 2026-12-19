import { useQuery } from "@tanstack/react-query";
import { CompanyPackageService } from "@/services/company-package.service";

export function usePlans() {
  return useQuery({ queryKey: ["plans"], queryFn: CompanyPackageService.listPlans });
}
