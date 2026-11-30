import type { JSX } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/Button";
import { logout as logoutRequest } from "@/services/auth";
import { useAuthStore } from "@/stores/auth-store";

export function LogoutButton(): JSX.Element {
  const navigate = useNavigate();
  const clearAuth = useAuthStore((state) => state.logout);

  async function handleLogout(): Promise<void> {
    try {
      await logoutRequest();
    } finally {
      clearAuth();
      navigate("/login", { replace: true });
    }
  }

  return (
    <Button className="pl-2 text-start" onClick={handleLogout} type="button" variant="secondary">
      Cerrar sesión
    </Button>
  );
}
