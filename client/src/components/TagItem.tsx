import type { JSX } from "react";
import { Link, useLocation } from "react-router-dom";
import { cn } from "@/utils/cn";

interface TagItemProps {
  label: string;
  path: string;
}

export function TagItem({ label, path }: TagItemProps): JSX.Element {
  const pathname = useLocation().pathname;
  const isActive = pathname === path;

  return (
    <li className="w-full">
      <Link
        className={cn(
          "block w-full rounded-lg p-2 text-[13px] hover:bg-white",
          isActive
            ? "border border-[#dfe1e5] bg-white font-bold text-black"
            : "font-medium text-[#676b72]",
        )}
        to={path}
      >
        #{label}
      </Link>
    </li>
  );
}
