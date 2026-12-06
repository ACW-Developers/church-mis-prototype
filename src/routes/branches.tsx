import { createFileRoute } from "@tanstack/react-router";

import { ModulePage } from "@/components/module-page";
import { validateModuleSearch } from "@/lib/module-search";
import { pageHead } from "@/lib/page-head";

export const Route = createFileRoute("/branches")({
  validateSearch: validateModuleSearch,
  head: () =>
    pageHead("Branches", "Keep every church location and its pastoral contacts connected."),
  component: BranchesPage,
});

function BranchesPage() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  return (
    <ModulePage
      moduleKey="branches"
      search={search}
      onSearchChange={(next) => navigate({ to: ".", search: next, replace: true })}
    />
  );
}
