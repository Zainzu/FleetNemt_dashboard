import type { PackageListParams } from "@/types/package";

export const packageKeys = {
  all: ["packages"] as const,
  list: (params: PackageListParams) => [...packageKeys.all, "list", params] as const,
};
