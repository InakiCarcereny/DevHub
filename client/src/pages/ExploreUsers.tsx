import { useEffect, useState } from "react";
import type { JSX } from "react";
import { Link, useSearchParams } from "react-router-dom";

import { ExploreUserCard } from "@/components/ExploreUserCard";
import { CardWrapper } from "@/components/ui/CardWrapper";
import { searchExploreUsers } from "@/services/users";
import type { ExploreUserCardData } from "@/types/explore";

export default function ExploreUsers(): JSX.Element {
  const [searchParams] = useSearchParams();
  const query = searchParams.get("q")?.trim() ?? "";

  const [users, setUsers] = useState<ExploreUserCardData[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;

    setLoading(true);

    void searchExploreUsers(query, 20)
      .then((data) => {
        if (active) {
          setUsers(data);
        }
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
    return <p className="font-light text-[#7e8288] text-sm">Cargando usuarios...</p>;
  }

  return (
    <div className="flex flex-col gap-5">
      <Link className="w-fit font-mono text-[#7e8288] text-sm hover:text-[#171b22]" to="/explore">
        ← volver a explorar
      </Link>

      <h1 className="font-bold text-2xl text-[#171b22]">Resultados de búsqueda: {query}</h1>

      <CardWrapper className="p-0">
        {users.length === 0 ? (
          <p className="py-6 text-center font-mono text-[#878992] text-sm">
            No se encontraron usuarios.
          </p>
        ) : (
          <ul className="flex flex-col">
            {users.map((user, index) => (
              <ExploreUserCard
                avatarUrl={user.avatarUrl}
                bio={user.bio}
                followersCount={user.followersCount}
                id={user.id}
                isFollowing={user.isFollowing}
                isLastRow={index === users.length - 1}
                isRightColumn
                key={user.id}
                username={user.username}
              />
            ))}
          </ul>
        )}
      </CardWrapper>
    </div>
  );
}
