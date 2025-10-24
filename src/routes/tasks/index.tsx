import { createFileRoute, Link } from "@tanstack/react-router";

import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/tasks/")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <>
      <Link to="/">
        <Button variant={"outline"} asChild>
          top
        </Button>
      </Link>
    </>
  );
}
