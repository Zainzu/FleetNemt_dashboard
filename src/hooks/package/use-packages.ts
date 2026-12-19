import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { PackageService } from "@/services/package.service";
import type { PackageListParams } from "@/types/package";
import { packageKeys } from "./package-keys";

export function usePackages(params: PackageListParams) {
  return useQuery({
    queryKey: packageKeys.list(params),
    queryFn: () => PackageService.list(params),
    placeholderData: keepPreviousData, // keep the old page on screen while the next loads
  });
}
