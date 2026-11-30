import type { JSX } from "react";
import { useEffect, useState } from "react";
import { Outlet } from "react-router-dom";

import { ActivitySideBar } from "@/components/ActivitySideBar";
import { NavigationSideBar } from "@/components/NavigationSideBar";
import { ScrollableMain } from "@/components/ScrollableMain";
import { UserHydrator } from "@/components/UserHydrator";
import { getMyProfile } from "@/services/users";
import type { UserCardData } from "@/types/user";

export default function MainLayout(): JSX.Element {
  const [me, setMe] = useState<UserCardData | null>(null);

  useEffect(() => {
    void getMyProfile().then((profile) => {
      if (profile) {
        setMe(profile);
      }
    });
  }, []);

  return (
    <>
      {me && <UserHydrator user={me} />}

      <div className="flex h-screen w-full justify-center">
        <div className="grid w-full max-w-310 grid-cols-[14rem_1fr_18rem] gap-8">
          <NavigationSideBar />

          <ScrollableMain>
            <Outlet />
          </ScrollableMain>

          <ActivitySideBar />
        </div>
      </div>
    </>
  );
}
