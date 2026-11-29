import { GlobeIcon } from "lucide-react";
import type { JSX } from "react";
import { Link } from "react-router-dom";
import { Separator } from "@/components/Separator";
import { UserCard } from "@/components/UserCard";

// TODO(nav): acá van <NavList /> (links a Home/Explore/Bookmarks/Tags) y
// <LogoutButton /> cuando se integren las ramas de navegación y auth. Por
// ahora se deja el layout armado y el espacio reservado para esos componentes.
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

        {/* TODO(nav): <nav className="w-full"><NavList /></nav> */}
        {/* TODO(tags): <TagList /> */}
      </div>

      <div className="flex flex-col gap-2">
        <Separator />
        {/* TODO(auth): <LogoutButton /> */}
      </div>
    </aside>
  );
}
