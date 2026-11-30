import axios from "axios";
import type { ApiErrorResponse } from "@/types/api";

export interface ActionResult {
  error?: string;
  success?: boolean;
}

export function extractErrorMessage(error: unknown, fallback: string): string {
  if (axios.isAxiosError<ApiErrorResponse>(error) && error.response?.data?.error) {
    return error.response.data.error;
  }

  return fallback;
}
