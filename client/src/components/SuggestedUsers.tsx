import { ArrowRight } from "lucide-react";
import type { JSX } from "react";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { SuggestedUserItem } from "@/components/SuggestedUserItem";
import { CardWrapper } from "@/components/ui/CardWrapper";
import { getSuggestedUsers } from "@/services/users";
import type { UserProfile } from "@/types/user";

export function SuggestedUsers(): JSX.Element | null {
  const [users, setUsers] = useState<UserProfile[]>([]);

  useEffect(() => {
    void getSuggestedUsers().then(setUsers);
  }, []);

  if (users.length === 0) return null;

  return (
    <CardWrapper as="section" className="flex flex-col gap-2">
      <h2 className="font-medium text-[#878992] text-[12px]">USUARIOS SUGERIDOS</h2>

      <ul>
        {users.map((user) => (
          <SuggestedUserItem
            avatarUrl={user.avatarUrl}
            id={user.id}
            key={user.id}
            username={user.username}
          />
        ))}
      </ul>

      <Link
        className="mt-2 flex items-center gap-2 font-light text-[#4265b3] text-xs"
        to="/explore"
      >
        ver más <ArrowRight color="#4265b3" size={12} />
      </Link>
    </CardWrapper>
  );
}
