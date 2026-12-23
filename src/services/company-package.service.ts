import { api } from "@/lib/api/client";
import type { ApiSuccess } from "@/types/api";
import type { PlanOption, PurchasedPackage } from "@/types/company-package";

export const CompanyPackageService = {
  /** Packages on sale (public endpoint), cheapest first. */
  async listPlans() {
    const { data } = await api.get<ApiSuccess<PlanOption[]>>("/packages/active");
    return data.data;
  },

  /** Drivers using a seat. Works without an active package, unlike the drivers API. */
  async activeDrivers() {
    const { data } = await api.get<ApiSuccess<{ activeDrivers: number }>>("/company-packages/driver-usage");
    return data.data.activeDrivers;
  },

  /** Starts the package now and replaces the current one. */
  async purchase(packageId: string) {
    const { data } = await api.post<ApiSuccess<PurchasedPackage>>("/company-packages", { packageId });
    return data.data;
  },
};
