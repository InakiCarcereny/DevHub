import { type JSX, useEffect } from "react";
import { useUserStore } from "@/stores/user-store";
import type { UserCardData } from "@/types/user";

// Carga al usuario "logueado" (simulado, ver mock de /v1/users/me) en el
// store global apenas se monta, para que widgets como UserCard y
// FollowButton sepan quién es el usuario actual.
export function UserHydrator({ user }: { user: UserCardData }): JSX.Element | null {
  const setUser = useUserStore((s) => s.setUser);

  useEffect(() => {
    setUser(user);
  }, [user, setUser]);

  return null;
}
