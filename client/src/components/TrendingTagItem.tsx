import type { JSX } from "react";
import { Link } from "react-router-dom";

interface TrendingTagItemProps {
  label: string;
}

export function TrendingTagItem({ label }: TrendingTagItemProps): JSX.Element {
  return (
    <li>
      <Link
        className="block rounded-lg border border-[#dfe1e5] bg-none p-2 text-center font-light text-[13px] text-black hover:border-[#9b9ea5]"
        to={`/tags/${label}`}
      >
        #{label}
      </Link>
    </li>
  );
}
