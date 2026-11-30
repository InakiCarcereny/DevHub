import axios from "axios";
import api from "@/api/client";
import type { LoginFormValues, RegisterFormValues } from "@/schemas/auth";
import type { ApiErrorResponse } from "@/types/api";
import type { AuthUser } from "@/types/auth";

interface AuthResult {
  error?: string;
  user?: AuthUser;
}

function extractErrorMessage(error: unknown, fallback: string): string {
  if (axios.isAxiosError<ApiErrorResponse>(error) && error.response?.data?.error) {
    return error.response.data.error;
  }
  return fallback;
}

export async function login(values: LoginFormValues): Promise<AuthResult> {
  try {
    const { data } = await api.post<AuthUser>("/v1/auth/login", values);
    return { user: data };
  } catch (error) {
    return {
      error: extractErrorMessage(error, "Email o contraseña incorrectos"),
    };
  }
}

export async function register(values: RegisterFormValues): Promise<AuthResult> {
  try {
    const { data } = await api.post<AuthUser>("/v1/auth/register", values);
    return { user: data };
  } catch (error) {
    return {
      error: extractErrorMessage(error, "No se pudo completar el registro"),
    };
  }
}

export async function logout(): Promise<void> {
  try {
    await api.post("/v1/auth/logout");
  } catch {
    // el logout del lado del cliente no depende de la respuesta del server
  }
}
