import type { JSX } from "react";
import { useEffect, useState } from "react";
import { Navigate, useParams } from "react-router-dom";
import { PostsPlaceholder } from "@/components/PostsPlaceholder";
import { ProfileHeader } from "@/components/ProfileHeader";
import { ProfileTabs } from "@/components/ProfileTabs";
import { getUserByUsername } from "@/services/users";
import { useUserStore } from "@/stores/user-store";
import type { UserProfile as UserProfileType } from "@/types/user";

export default function UserProfile(): JSX.Element {
  const { handle } = useParams<{ handle: string }>();
  const currentUser = useUserStore((s) => s.user);

  const [profile, setProfile] = useState<UserProfileType | null>(null);
  const [notFound, setNotFound] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!handle) return;

    let active = true;
    setLoading(true);

    getUserByUsername(handle).then((data) => {
      if (!active) return;

      setProfile(data);
      setNotFound(!data);
      setLoading(false);
    });

    return (): void => {
      active = false;
    };
  }, [handle]);

  if (loading) {
    return <p className="font-light text-[#7e8288] text-sm">Cargando perfil...</p>;
  }

  if (notFound || !profile) {
    return <p className="font-light text-[#7e8288] text-sm">No encontramos a @{handle}.</p>;
  }

  if (currentUser?.id === profile.id) {
    return <Navigate replace to="/profile" />;
  }

  return (
    <div className="flex flex-col gap-6">
      <ProfileHeader isFollowing={profile.isFollowing} isOwnProfile={false} profile={profile} />

      <ProfileTabs
        postsSlot={<PostsPlaceholder message="Todavía no hay posts para mostrar." />}
        repostsSlot={<PostsPlaceholder message="Todavía no hizo reposts." />}
      />
    </div>
  );
}
