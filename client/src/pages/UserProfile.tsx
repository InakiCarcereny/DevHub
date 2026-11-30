import type { JSX } from "react";
import { useEffect, useState } from "react";
import { Navigate, useParams } from "react-router-dom";
import { PostList } from "@/components/PostList";
import { ProfileHeader } from "@/components/ProfileHeader";
import { ProfileTabs } from "@/components/ProfileTabs";
import { getUserPosts, getUserReposts } from "@/services/posts";
import { getUserByUsername } from "@/services/users";
import { useUserStore } from "@/stores/user-store";
import type { Post } from "@/types/post";
import type { UserProfile as UserProfileType } from "@/types/user";

export default function UserProfile(): JSX.Element {
  const { handle } = useParams<{ handle: string }>();
  const currentUser = useUserStore((s) => s.user);

  const [profile, setProfile] = useState<UserProfileType | null>(null);
  const [notFound, setNotFound] = useState(false);
  const [loading, setLoading] = useState(true);
  const [userPosts, setUserPosts] = useState<Post[]>([]);
  const [userReposts, setUserReposts] = useState<Post[]>([]);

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

  useEffect(() => {
    if (!handle) return;

    let active = true;

    void Promise.all([getUserPosts(handle), getUserReposts(handle)]).then(([posts, reposts]) => {
      if (!active) return;

      setUserPosts(posts);
      setUserReposts(reposts);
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
        postsSlot={<PostList emptyMessage="Todavía no hay posts para mostrar." posts={userPosts} />}
        repostsSlot={<PostList emptyMessage="Todavía no hizo reposts." posts={userReposts} />}
      />
    </div>
  );
}
