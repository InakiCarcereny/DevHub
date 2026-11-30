import type { JSX } from "react";
import { useEffect, useState } from "react";
import { TagItem } from "@/components/TagItem";
import { getFollowedTags } from "@/services/tags";
import type { TagCardData } from "@/types/tag";

export function TagList(): JSX.Element | null {
  const [tags, setTags] = useState<TagCardData[]>([]);

  useEffect(() => {
    void (async (): Promise<void> => {
      try {
        setTags(await getFollowedTags());
      } catch {
        setTags([]);
      }
    })();
  }, []);

  if (tags.length === 0) return null;

  return (
    <div className="flex flex-col gap-1">
      <span className="pl-2.5 font-medium text-[#878992] text-[12px]">TUS TAGS</span>

      <nav className="w-full">
        <ul className="flex w-full flex-col gap-1">
          {tags.map((tag) => (
            <TagItem key={tag.id} label={tag.label} path={`/tags/${tag.label}`} />
          ))}
        </ul>
      </nav>
    </div>
  );
}
