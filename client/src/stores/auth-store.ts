import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { AuthUser } from "@/types/auth";

interface AuthStore {
  isAuthenticated: boolean;
  login: (user: AuthUser) => void;
  logout: () => void;
  user: AuthUser | null;
}

export const useAuthStore = create<AuthStore>()(
  persist(
    (set) => ({
      isAuthenticated: false,
      login: (user): void => set({ isAuthenticated: true, user }),
      logout: (): void => set({ isAuthenticated: false, user: null }),
      user: null,
    }),
    { name: "devhub-auth" },
  ),
);
