import type { JSX } from "react";
import { Outlet } from "react-router-dom";

export default function AuthLayout(): JSX.Element {
  return (
    <div className="flex min-h-screen w-full">
      <Outlet />
    </div>
  );
}
