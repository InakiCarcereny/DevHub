import type { JSX } from "react";
import { useCallback, useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { ExploreFilters } from "@/components/ExploreFilters";
import { ExploreSearch } from "@/components/ExploreSearch";
import { ExploreTagCard } from "@/components/ExploreTagCard";
import { ExploreUserCard } from "@/components/ExploreUserCard";
import { PostCard } from "@/components/PostCard";
import { CardWrapper } from "@/components/ui/CardWrapper";
import { getPosts } from "@/services/posts";
import { getFollowedTags, getTrendingTags, searchTags } from "@/services/tags";
import { getSuggestedUsers, searchExploreUsers } from "@/services/users";
import type { ExploreUserCardData } from "@/types/explore";
import type { Post, PostType } from "@/types/post";
import type { TagCardData } from "@/types/tag";
import { buildExploreSection } from "@/utils/build-explore-section";
import { cn } from "@/utils/cn";

function getPostType(value: string | null): PostType | undefined {
  if (value === "snippet" || value === "question" || value === "article") {
    return value;
  }

  return undefined;
}

export default function Explore(): JSX.Element {
  const [searchParams] = useSearchParams();

  const query = searchParams.get("q")?.trim() ?? "";
  const activeType = getPostType(searchParams.get("type"));
  const hasSearch = query.length > 0;
  const searchLimit = hasSearch ? 5 : 4;

  const [posts, setPosts] = useState<Post[]>([]);
  const [searchedTags, setSearchedTags] = useState<TagCardData[]>([]);
  const [recommendedTags, setRecommendedTags] = useState<TagCardData[]>([]);
  const [searchedUsers, setSearchedUsers] = useState<ExploreUserCardData[]>([]);
  const [recommendedUsers, setRecommendedUsers] = useState<ExploreUserCardData[]>([]);
  const [followedTagIds, setFollowedTagIds] = useState<Set<string>>(new Set());

  const [loading, setLoading] = useState(true);

  const loadExploreData = useCallback(async (): Promise<void> => {
    setLoading(true);

    try {
      const [postsResponse, tags, users, followedTags] = await Promise.all([
        getPosts({
          query,
          type: activeType,
          limit: 20,
        }),
        hasSearch ? searchTags(query, searchLimit) : Promise.resolve([]),
        hasSearch ? searchExploreUsers(query, searchLimit) : Promise.resolve([]),
        getFollowedTags(),
      ]);

      const shouldLoadRecommendedTags = !hasSearch || tags.length === 0;

      const shouldLoadRecommendedUsers = !hasSearch || users.length === 0;

      const [fallbackTags, fallbackUsers] = await Promise.all([
        shouldLoadRecommendedTags ? getTrendingTags(4) : Promise.resolve([]),
        shouldLoadRecommendedUsers ? getSuggestedUsers(4) : Promise.resolve([]),
      ]);

      setPosts(postsResponse.data);
      setSearchedTags(tags);
      setSearchedUsers(users);
      setRecommendedTags(fallbackTags);
      setRecommendedUsers(fallbackUsers);
      setFollowedTagIds(new Set(followedTags.map((tag) => tag.id)));
    } catch {
      setPosts([]);
      setSearchedTags([]);
      setSearchedUsers([]);
      setRecommendedTags([]);
      setRecommendedUsers([]);
      setFollowedTagIds(new Set());
    } finally {
      setLoading(false);
    }
  }, [activeType, hasSearch, query, searchLimit]);

  useEffect(() => {
    void loadExploreData();
  }, [loadExploreData]);

  const tagsSection = buildExploreSection(searchedTags, recommendedTags, hasSearch, {
    found: "TAGS ENCONTRADOS",
    notFound: "TAG NO ENCONTRADO · TAGS RECOMENDADOS",
    recommended: "TAGS PARA SEGUIR",
  });

  const usersSection = buildExploreSection(searchedUsers, recommendedUsers, hasSearch, {
    found: "USUARIOS ENCONTRADOS",
    notFound: "USUARIO NO ENCONTRADO · USUARIOS RECOMENDADOS",
    recommended: "USUARIOS PARA SEGUIR",
  });

  if (loading) {
    return <p className="font-light text-[#7e8288] text-sm">Cargando exploración...</p>;
  }

  return (
    <div className="flex flex-col gap-6">
      <header>
        <h1 className="font-bold text-3xl text-[#171b22]">Explorar</h1>
      </header>

      <ExploreSearch />

      <ExploreFilters activeType={activeType} />

      <section className="flex flex-col gap-3">
        <h2 className="font-medium text-[#878992] text-[12px]">{tagsSection.title}</h2>

        <CardWrapper className="overflow-hidden p-0">
          <div className="grid auto-rows-37.5 grid-cols-2">
            {tagsSection.slots.map((tag, index) => {
              const cellClassName = cn(
                "border-[#dfe1e5] p-4",
                index % 2 === 0 && "border-r",
                index < 2 && "border-b",
              );

              return (
                <ExploreTagCard
                  cellClassName={cellClassName}
                  isFollowing={tag ? followedTagIds.has(tag.id) : false}
                  key={tag?.id ?? `empty-tag-${index}`}
                  tag={tag}
                />
              );
            })}
          </div>

          {tagsSection.hasMore && (
            <div className="flex justify-end border-[#dfe1e5] border-t p-3">
              <Link
                className="font-mono text-[#4265b3] text-xs hover:underline"
                to={`/explore/tags?q=${encodeURIComponent(query)}`}
              >
                ver más →
              </Link>
            </div>
          )}
        </CardWrapper>
      </section>

      <section className="flex flex-col gap-3">
        <h2 className="font-medium text-[#878992] text-[12px]">{usersSection.title}</h2>

        <CardWrapper className="overflow-hidden p-0">
          <ul className="grid auto-rows-40 grid-cols-2">
            {usersSection.slots.map((user, index) => {
              if (!user) {
                return (
                  <li
                    aria-hidden
                    className={cn(
                      "border-[#dfe1e5] p-4",
                      index % 2 === 0 && "border-r",
                      index < 2 && "border-b",
                    )}
                    key={`empty-user-${index}`}
                  />
                );
              }

              return (
                <ExploreUserCard
                  avatarUrl={user.avatarUrl}
                  bio={user.bio}
                  followersCount={user.followersCount}
                  id={user.id}
                  isFollowing={user.isFollowing}
                  isLastRow={index >= 2}
                  isRightColumn={index % 2 === 1}
                  key={user.id}
                  username={user.username}
                />
              );
            })}
          </ul>

          {usersSection.hasMore && (
            <div className="flex justify-end border-[#dfe1e5] border-t p-3">
              <Link
                className="font-mono text-[#4265b3] text-xs hover:underline"
                to={`/explore/users?q=${encodeURIComponent(query)}`}
              >
                ver más →
              </Link>
            </div>
          )}
        </CardWrapper>
      </section>

      <section className="flex flex-col gap-3">
        <h2 className="font-mono text-[#7e8288] text-xs">
          RESULTADOS · {posts.length} PUBLICACIONES
        </h2>

        {posts.length === 0 ? (
          <p className="py-8 text-center font-mono text-[#878992] text-sm">
            No se encontraron publicaciones.
          </p>
        ) : (
          <div className="flex flex-col gap-4">
            {posts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
