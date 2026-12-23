export type VehicleStatus = "ACTIVE" | "IN_MAINTENANCE" | "INACTIVE";

export interface Vehicle {
  id: string;
  plateNumber: string; // unique in the company
  make: string;
  model: string;
  year: number;
  status: VehicleStatus;
  driver: { id: string; firstName: string; lastName: string } | null; // who drives it now
  createdAt: string;
  updatedAt: string;
}

export interface SaveVehicleInput {
  plateNumber: string;
  make: string;
  model: string;
  year: number;
}

export interface VehicleListParams {
  page: number;
  limit: number;
  search?: string;
  status?: VehicleStatus;
}

export type VehicleCounts = Record<VehicleStatus, number>;
