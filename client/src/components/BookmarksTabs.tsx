import type { JSX } from "react";
import { cn } from "@/utils/cn";
import type { BookmarkCounts, BookmarkFilter } from "@/types/bookmark";

interface BookmarksTabsProps {
  activeFilter: BookmarkFilter;
  counts: BookmarkCounts;
  onChange: (filter: BookmarkFilter) => void;
}

const TABS: { label: string; value: BookmarkFilter }[] = [
  { label: "todos", value: "all" },
  { label: "snippets", value: "snippet" },
  { label: "artículos", value: "article" },
  { label: "preguntas", value: "question" },
];

export function BookmarksTabs({ activeFilter, counts, onChange }: BookmarksTabsProps): JSX.Element {
  return (
    <div className="flex flex-wrap gap-2" role="tablist">
      {TABS.map(({ label, value }) => (
        <button
          aria-selected={activeFilter === value}
          className={cn(
            "cursor-pointer rounded-lg border px-3 py-1.5 text-[13px] font-medium",
            activeFilter === value
              ? "border-[#171b22] bg-[#171b22] text-white"
              : "border-[#dfe1e5] text-[#676b72] hover:border-[#9b9ea5]",
          )}
          key={value}
          onClick={() => onChange(value)}
          role="tab"
          type="button"
        >
          {label} {counts[value]}
        </button>
      ))}
    </div>
  );
}
