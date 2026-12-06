import { createFileRoute } from "@tanstack/react-router";

import { ModulePage } from "@/components/module-page";
import { validateModuleSearch } from "@/lib/module-search";
import { pageHead } from "@/lib/page-head";

export const Route = createFileRoute("/communication")({
  validateSearch: validateModuleSearch,
  head: () =>
    pageHead("Communication", "Plan church-wide updates and keep message drafts organized."),
  component: CommunicationPage,
});

function CommunicationPage() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  return (
    <ModulePage
      moduleKey="communication"
      search={search}
      onSearchChange={(next) => navigate({ to: ".", search: next, replace: true })}
    />
  );
}
