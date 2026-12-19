export type PackageStatus = "ACTIVE" | "INACTIVE";

export interface Package {
  id: string;
  name: string;
  maxDrivers: number;
  durationDays: number;
  priceCents: number; // 4999 = $49.99
  status: PackageStatus;
  createdAt: string;
  updatedAt: string;
}

export interface PackageInput {
  name: string;
  maxDrivers: number;
  durationDays: number;
  priceCents: number;
}

export interface PackageListParams {
  page: number;
  limit: number;
  status?: PackageStatus;
}
