import type { JSX } from "react";
import { useCallback, useEffect, useRef, useState } from "react";
import { PostsPlaceholder } from "@/components/PostsPlaceholder";
import { ProfileHeader } from "@/components/ProfileHeader";
import { ProfileTabs } from "@/components/ProfileTabs";
import { getMyProfile } from "@/services/users";
import { useModalStore } from "@/stores/modal-store";
import type { UserProfile } from "@/types/user";

export default function Profile(): JSX.Element {
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);

  const isEditModalOpen = useModalStore((s) => s.isOpen && s.type === "edit-profile");
  const wasEditModalOpen = useRef(false);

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
    if (wasEditModalOpen.current && !isEditModalOpen) {
      void fetchProfile().then((data) => {
        if (data) setProfile(data);
      });
    }

    wasEditModalOpen.current = isEditModalOpen;
  }, [isEditModalOpen, fetchProfile]);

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
        postsSlot={<PostsPlaceholder message="Todavía no hay posts para mostrar." />}
        repostsSlot={<PostsPlaceholder message="Todavía no hizo reposts." />}
      />
    </div>
  );
}
