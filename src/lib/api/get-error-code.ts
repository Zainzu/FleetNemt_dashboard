import { isAxiosError } from "axios";
import type { ApiError } from "@/types/api";

/** The backend's machine-readable code, e.g. "EMAIL_NOT_VERIFIED", if it sent one. */
export const getErrorCode = (error: unknown) =>
  isAxiosError<ApiError>(error) ? error.response?.data?.errorCode : undefined;
