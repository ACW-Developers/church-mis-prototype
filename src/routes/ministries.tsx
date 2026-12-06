import { createFileRoute } from "@tanstack/react-router";

import { ModulePage } from "@/components/module-page";
import { validateModuleSearch } from "@/lib/module-search";
import { pageHead } from "@/lib/page-head";

export const Route = createFileRoute("/ministries")({
  validateSearch: validateModuleSearch,
  head: () =>
    pageHead("Ministries & departments", "Organize ministry teams, leaders and departments."),
  component: MinistriesPage,
});

function MinistriesPage() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  return (
    <ModulePage
      moduleKey="ministries"
      search={search}
      onSearchChange={(next) => navigate({ to: ".", search: next, replace: true })}
    />
  );
}
