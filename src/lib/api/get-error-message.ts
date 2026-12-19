import { isAxiosError } from "axios";
import type { ApiError } from "@/types/api";

export function getErrorMessage(error: unknown): string {
  if (isAxiosError<ApiError>(error)) {
    const message = error.response?.data?.message;
    if (Array.isArray(message)) return message[0];
    if (message) return message;
    if (!error.response) return "Can't reach the server.";
  }
  return "Something went wrong. Please try again.";
}
