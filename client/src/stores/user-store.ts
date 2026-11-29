import { create } from "zustand";
import type { UserCardData } from "@/types/user";

interface UserStore {
  clearUser: () => void;
  setUser: (user: UserCardData) => void;
  user: UserCardData | null;
}

export const useUserStore = create<UserStore>((set) => ({
  clearUser: (): void => set({ user: null }),
  setUser: (user): void => set({ user }),
  user: null,
}));
