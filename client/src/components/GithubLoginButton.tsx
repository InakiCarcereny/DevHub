import type { JSX } from "react";
import { Button } from "@/components/ui/Button";

export function GithubLoginButton(): JSX.Element {
  return (
    <Button
      className="bg-white p-4 text-black"
      title="Próximamente"
      type="button"
      variant="tertiary"
    >
      GitHub
    </Button>
  );
}
