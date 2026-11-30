import type { JSX } from "react";
import { useCallback, useEffect, useRef, useState } from "react";
import { PostList } from "@/components/PostList";
import { ProfileHeader } from "@/components/ProfileHeader";
import { ProfileTabs } from "@/components/ProfileTabs";
import { getUserPosts, getUserReposts } from "@/services/posts";
import { getMyProfile } from "@/services/users";
import { useModalStore } from "@/stores/modal-store";
import type { Post } from "@/types/post";
import type { UserProfile } from "@/types/user";

export default function Profile(): JSX.Element {
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [userPosts, setUserPosts] = useState<Post[]>([]);
  const [userReposts, setUserReposts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);

  const isEditModalOpen = useModalStore((s) => s.isOpen && s.type === "edit-profile");
  const wasEditModalOpen = useRef(false);
  const isPublishModalOpen = useModalStore((s) => s.isOpen && s.type === "create-post");
  const wasPublishModalOpen = useRef(false);

  const fetchProfile = useCallback(async (): Promise<UserProfile | null> => {
    return getMyProfile();
  }, []);

  useEffect(() => {
    let active = true;

    fetchProfile().then((data) => {
      if (active) {
        setProfile(data);
        setLoading(false);
      }
    });

    return (): void => {
      active = false;
    };
  }, [fetchProfile]);

  useEffect(() => {
    if (!profile) return;

    let active = true;

    void Promise.all([getUserPosts(profile.username), getUserReposts(profile.username)]).then(
      ([posts, reposts]) => {
        if (!active) return;

        setUserPosts(posts);
        setUserReposts(reposts);
      },
    );

    return (): void => {
      active = false;
    };
  }, [profile]);

  useEffect(() => {
    if (wasEditModalOpen.current && !isEditModalOpen) {
      void fetchProfile().then((data) => {
        if (data) setProfile(data);
      });
    }

    wasEditModalOpen.current = isEditModalOpen;
  }, [isEditModalOpen, fetchProfile]);

  useEffect(() => {
    if (wasPublishModalOpen.current && !isPublishModalOpen && profile) {
      void getUserPosts(profile.username).then(setUserPosts);
    }

    wasPublishModalOpen.current = isPublishModalOpen;
  }, [isPublishModalOpen, profile]);

  if (loading) {
    return <p className="font-light text-[#7e8288] text-sm">Cargando perfil...</p>;
  }

  if (!profile) {
    return <p className="font-light text-[#7e8288] text-sm">No se pudo cargar tu perfil.</p>;
  }

  return (
    <div className="flex flex-col gap-6">
      <ProfileHeader isOwnProfile profile={profile} />

      <ProfileTabs
        postsSlot={<PostList emptyMessage="Todavía no hay posts para mostrar." posts={userPosts} />}
        repostsSlot={<PostList emptyMessage="Todavía no hizo reposts." posts={userReposts} />}
      />
    </div>
  );
}
