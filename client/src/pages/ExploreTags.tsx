import type { JSX } from "react";
import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { TagFollowButton } from "@/components/TagFollowButton";
import { CardWrapper } from "@/components/ui/CardWrapper";
import { getFollowedTags, searchTags } from "@/services/tags";
import type { TagCardData } from "@/types/tag";

export default function ExploreTags(): JSX.Element {
  const [searchParams] = useSearchParams();
  const query = searchParams.get("q")?.trim() ?? "";

  const [tags, setTags] = useState<TagCardData[]>([]);
  const [followedTagIds, setFollowedTagIds] = useState<Set<string>>(new Set());
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;

    setLoading(true);

    void Promise.all([searchTags(query, 20), getFollowedTags()])
      .then(([searchResults, followedTags]) => {
        if (!active) {
          return;
        }

        setTags(searchResults);
        setFollowedTagIds(new Set(followedTags.map((tag) => tag.id)));
      })
      .finally(() => {
        if (active) {
          setLoading(false);
        }
      });

    return (): void => {
      active = false;
    };
  }, [query]);

  if (loading) {
    return <p className="font-light text-[#7e8288] text-sm">Cargando tags...</p>;
  }

  return (
    <div className="flex flex-col gap-5">
      <Link className="w-fit font-mono text-[#7e8288] text-sm hover:text-[#171b22]" to="/explore">
        ← volver a explorar
      </Link>

      <h1 className="font-bold text-2xl text-[#171b22]">Resultados de búsqueda: {query}</h1>

      <CardWrapper className="p-0">
        {tags.length === 0 ? (
          <p className="py-6 text-center font-mono text-[#878992] text-sm">
            No se encontraron tags.
          </p>
        ) : (
          <ul className="flex flex-col">
            {tags.map((tag) => (
              <li
                className="flex items-center justify-between gap-4 border-[#dfe1e5] border-b p-4 last:border-b-0"
                key={tag.id}
              >
                <Link
                  className="flex min-w-0 flex-1 flex-col gap-2"
                  to={`/tags/${encodeURIComponent(tag.label)}`}
                >
                  <span className="font-mono text-[#171b22] text-[15px]">#{tag.label}</span>

                  {tag.description && (
                    <span className="text-[#494d56] text-sm">{tag.description}</span>
                  )}

                  <span className="font-mono text-[#7e8288] text-xs">
                    {tag.followersCount} seguidores · {tag.postsCount} posts
                  </span>
                </Link>

                <TagFollowButton
                  className="min-w-24 px-3 py-1 text-[13px]"
                  initialIsFollowing={followedTagIds.has(tag.id)}
                  tagId={tag.id}
                />
              </li>
            ))}
          </ul>
        )}
      </CardWrapper>
    </div>
  );
}
