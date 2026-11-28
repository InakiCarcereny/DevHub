import axios from "axios";
import api from "@/api/client";
import type { EditProfileFormValues } from "@/schemas/profile";
import type { ApiErrorResponse, ListQueryParams, PaginatedResponse } from "@/types/api";
import type { ExploreUserCardData } from "@/types/explore";
import type { FollowListTab } from "@/types/follow";
import type { UserListItem, UserProfile } from "@/types/user";

interface ActionResult {
  error?: string;
  success?: boolean;
}

function extractErrorMessage(error: unknown, fallback: string): string {
  if (axios.isAxiosError<ApiErrorResponse>(error) && error.response?.data?.error) {
    return error.response.data.error;
  }
  return fallback;
}

export async function getUsers(
  params: ListQueryParams = {},
): Promise<PaginatedResponse<UserProfile>> {
  const { data } = await api.get<PaginatedResponse<UserProfile>>("/v1/users", {
    params,
  });
  return data;
}

export async function getUserByUsername(username: string): Promise<UserProfile | null> {
  try {
    const { data } = await api.get<UserProfile>(`/v1/users/${username}`);
    return data;
  } catch {
    return null;
  }
}

export async function getMyProfile(): Promise<UserProfile | null> {
  try {
    const { data } = await api.get<UserProfile>("/v1/users/me");
    return data;
  } catch {
    return null;
  }
}

export async function updateProfile(values: EditProfileFormValues): Promise<ActionResult> {
  try {
    await api.patch("/v1/users/me", values);
    return { success: true };
  } catch (error) {
    return {
      error: extractErrorMessage(error, "No se pudo actualizar el perfil"),
    };
  }
}

export async function updateAvatar(url: string): Promise<ActionResult> {
  try {
    await api.patch("/v1/users/me", { avatarUrl: url });
    return { success: true };
  } catch (error) {
    return { error: extractErrorMessage(error, "No se pudo subir el avatar") };
  }
}

export async function updateCover(url: string): Promise<ActionResult> {
  try {
    await api.patch("/v1/users/me", { coverUrl: url });
    return { success: true };
  } catch (error) {
    return { error: extractErrorMessage(error, "No se pudo subir la portada") };
  }
}

export async function getFollowList(userId: string, tab: FollowListTab): Promise<UserListItem[]> {
  const { data } = await api.get<UserListItem[]>(`/v1/users/${userId}/${tab}`);
  return data;
}

export async function followUser(targetUserId: string): Promise<ActionResult> {
  try {
    await api.post(`/v1/users/${targetUserId}/follow`);
    return { success: true };
  } catch (error) {
    return {
      error: extractErrorMessage(error, "No se pudo seguir al usuario"),
    };
  }
}

export async function unfollowUser(targetUserId: string): Promise<ActionResult> {
  try {
    await api.delete(`/v1/users/${targetUserId}/follow`);
    return { success: true };
  } catch (error) {
    return {
      error: extractErrorMessage(error, "No se pudo dejar de seguir al usuario"),
    };
  }
}

export async function removeFollower(followerId: string): Promise<ActionResult> {
  try {
    await api.delete(`/v1/users/me/followers/${followerId}`);
    return { success: true };
  } catch (error) {
    return {
      error: extractErrorMessage(error, "No se pudo eliminar al seguidor"),
    };
  }
}

export async function getSuggestedUsers(limit = 3): Promise<UserProfile[]> {
  const { data } = await api.get<UserProfile[]>("/v1/users/suggested", {
    params: { limit },
  });
  return data;
}

export async function searchExploreUsers(query: string, limit = 4): Promise<ExploreUserCardData[]> {
  if (!query.trim()) return [];

  const { data } = await api.get<ExploreUserCardData[]>("/v1/users/search", {
    params: { limit, q: query },
  });
  return data;
}
