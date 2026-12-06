import { createFileRoute } from "@tanstack/react-router";

import { ModulePage } from "@/components/module-page";
import { validateModuleSearch } from "@/lib/module-search";
import { pageHead } from "@/lib/page-head";

export const Route = createFileRoute("/members")({
  validateSearch: validateModuleSearch,
  head: () =>
    pageHead("Members", "Keep member and visitor details organized in one welcoming place."),
  component: MembersPage,
});

function MembersPage() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  return (
    <ModulePage
      moduleKey="members"
      search={search}
      onSearchChange={(next) => navigate({ to: ".", search: next, replace: true })}
    />
  );
}
