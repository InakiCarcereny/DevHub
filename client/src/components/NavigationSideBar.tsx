import { GlobeIcon } from "lucide-react";
import type { JSX } from "react";
import { Link } from "react-router-dom";
import { NavList } from "@/components/NavList";
import { Separator } from "@/components/Separator";
import { TagList } from "@/components/TagList";
import { UserCard } from "@/components/UserCard";

// TODO(auth): <LogoutButton /> cuando se integre la rama de auth.
export function NavigationSideBar(): JSX.Element {
  return (
    <aside className="sticky top-0 flex flex-col justify-between overflow-y-auto py-6">
      <div className="flex flex-col gap-4">
        <header>
          <Link className="flex items-center gap-2" to="/">
            <GlobeIcon />
            <h1 className="font-bold text-lg">DevHub</h1>
          </Link>
        </header>

        <UserCard />

        <nav className="w-full">
          <NavList />
        </nav>

        <TagList />
      </div>

      <div className="flex flex-col gap-2">
        <Separator />
        {/* TODO(auth): <LogoutButton /> */}
      </div>
    </aside>
  );
}
