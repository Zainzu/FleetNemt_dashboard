/** BLOCKED is shown as "Inactive": the driver can't log in and doesn't use a seat. */
export type DriverStatus = "ACTIVE" | "BLOCKED";

export interface Driver {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string | null;
  status: DriverStatus;
  vehicle: { id: string; plateNumber: string; make: string; model: string } | null; // what they drive now
  lastLoginAt: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface CreateDriverInput {
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
}

/** Email can't be changed after creation. phone: null clears it. */
export interface UpdateDriverInput {
  firstName: string;
  lastName: string;
  phone: string | null;
}

export interface DriverListParams {
  page: number;
  limit: number;
  search?: string;
  status?: DriverStatus;
}
