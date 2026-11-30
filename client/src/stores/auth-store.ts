import { create } from "zustand";
import { persist } from "zustand/middleware";

interface AuthStore {
  isAuthenticated: boolean;
  login: () => void;
  logout: () => void;
}

export const useAuthStore = create<AuthStore>()(
  persist(
    (set) => ({
      isAuthenticated: false,
      login: (): void => set({ isAuthenticated: true }),
      logout: (): void => set({ isAuthenticated: false }),
    }),
    { name: "devhub-auth" },
  ),
);
