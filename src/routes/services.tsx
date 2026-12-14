import { createFileRoute } from "@tanstack/react-router";
import { Outlet } from "@tanstack/react-router";

// Parent route for /services/* — renders <Outlet /> so child routes
// (the index page and individual service pages) can mount.
export const Route = createFileRoute("/services")({
  component: ServicesLayout,
});

function ServicesLayout() {
  return <Outlet />;
}
