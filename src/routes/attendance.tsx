import { createFileRoute } from "@tanstack/react-router";

import { ModulePage } from "@/components/module-page";
import { validateModuleSearch } from "@/lib/module-search";
import { pageHead } from "@/lib/page-head";

export const Route = createFileRoute("/attendance")({
  validateSearch: validateModuleSearch,
  head: () =>
    pageHead("Attendance", "Record service attendance and follow how your gatherings grow."),
  component: AttendancePage,
});

function AttendancePage() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  return (
    <ModulePage
      moduleKey="attendance"
      search={search}
      onSearchChange={(next) => navigate({ to: ".", search: next, replace: true })}
    />
  );
}
