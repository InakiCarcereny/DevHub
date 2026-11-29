import type { JSX } from "react";
import { useEffect, useState } from "react";
import { Outlet } from "react-router-dom";
import { SuggestedUsers } from "@/components/SuggestedUsers";
import { UserCard } from "@/components/UserCard";
import { UserHydrator } from "@/components/UserHydrator";
import { getMyProfile } from "@/services/users";
import type { UserCardData } from "@/types/user";

export default function MainLayout(): JSX.Element {
  const [me, setMe] = useState<UserCardData | null>(null);

  useEffect(() => {
    void getMyProfile().then((profile) => {
      if (profile) setMe(profile);
    });
  }, []);

  return (
    <div className="flex min-h-screen">
      {me && <UserHydrator user={me} />}

      <aside className="flex w-64 shrink-0 flex-col gap-4 border-[#dfe1e5] border-r p-4">
        <UserCard />

        <SuggestedUsers />
      </aside>

      <main className="flex-1 p-8">
        <Outlet />
      </main>
    </div>
  );
}
