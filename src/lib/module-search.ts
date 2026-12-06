export type ModuleSearch = { q?: string; filter?: string };

export function validateModuleSearch(search: Record<string, unknown>): ModuleSearch {
  const result: ModuleSearch = {};
  const q = search["q"];
  const filter = search["filter"];
  if (typeof q === "string" && q.length > 0) result.q = q;
  if (typeof filter === "string" && filter.length > 0) result.filter = filter;
  return result;
}
