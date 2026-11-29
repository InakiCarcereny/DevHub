import type { JSX } from "react";
import { SuggestedUsers } from "@/components/SuggestedUsers";

// TODO(tags): acá va <TrendingTags /> cuando se integre la rama de tags.
export function ActivitySideBar(): JSX.Element {
  return (
    <aside className="sticky top-0 flex flex-col gap-4 overflow-y-auto py-6">
      <SuggestedUsers />
    </aside>
  );
}
