import type { JSX } from "react";
import { useEffect, useState } from "react";
import { Navigate, useParams } from "react-router-dom";
import { FollowPageHeader } from "@/components/FollowPageHeader";
import { FollowUserList } from "@/components/FollowUserList";
import { getFollowList, getMyProfile, getUserByUsername } from "@/services/users";
import { useUserStore } from "@/stores/user-store";
import type { UserListItem, UserProfile } from "@/types/user";
import { getFollowListTab } from "@/utils/follow-tab";
import { formatDisplayName } from "@/utils/format-display-name";

export default function FollowList(): JSX.Element {
  const { handle, tab: tabSlug } = useParams<{
    handle?: string;
    tab: string;
  }>();
  const tab = getFollowListTab(tabSlug);
  const isOwn = !handle;
  const currentUser = useUserStore((s) => s.user);

  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [users, setUsers] = useState<UserListItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!tab) return;

    let active = true;
    setLoading(true);

    const loadProfile = isOwn ? getMyProfile() : getUserByUsername(handle!);

    void loadProfile.then(async (data) => {
      if (!active) return;

      setProfile(data);

      if (!data) {
        setLoading(false);
        return;
      }

      const list = await getFollowList(isOwn ? "me" : data.id, tab);
      if (!active) return;

      setUsers(list);
      setLoading(false);
    });

    return (): void => {
      active = false;
    };
  }, [handle, isOwn, tab]);

  if (!tab) {
    return <p className="font-light text-[#7e8288] text-sm">Sección no encontrada.</p>;
  }

  if (loading) {
    return <p className="font-light text-[#7e8288] text-sm">Cargando...</p>;
  }

  if (!profile) {
    return <p className="font-light text-[#7e8288] text-sm">No encontramos a @{handle}.</p>;
  }

  if (!isOwn && currentUser?.id === profile.id) {
    return <Navigate replace to={`/profile/${tab}`} />;
  }

  const basePath = isOwn ? "/profile" : `/users/${profile.username}`;

  return (
    <div className="flex flex-col gap-6">
      <FollowPageHeader
        backHref={isOwn ? "/profile" : `/users/${profile.username}`}
        displayName={formatDisplayName(profile.username)}
        followersCount={profile.followersCount}
        followersHref={`${basePath}/followers`}
        followingCount={profile.followingCount}
        followingHref={`${basePath}/following`}
        tab={tab}
      />

      <FollowUserList
        emptyMessage={
          tab === "followers"
            ? isOwn
              ? "Todavía no tenés seguidores."
              : "Todavía no tiene seguidores."
            : isOwn
              ? "Todavía no seguís a nadie."
              : "Todavía no sigue a nadie."
        }
        initialUsers={users}
        removable={isOwn && tab === "followers"}
        tab={tab}
      />
    </div>
  );
}
