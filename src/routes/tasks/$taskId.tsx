import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/tasks/$taskId")({
  component: RouteComponent,
});

function RouteComponent() {
  return <div>Hello &quot;/tasks/$path&quot;!</div>;
}
