export const recordModules = [
  "members",
  "attendance",
  "finance",
  "ministries",
  "events",
  "branches",
  "communication",
] as const;

export type RecordModule = (typeof recordModules)[number];

export type ChurchRecord = {
  id: string;
  createdAt: string;
  fields: Record<string, string>;
};

export type ChurchStore = Record<RecordModule, ChurchRecord[]>;

export function createEmptyChurchStore(): ChurchStore {
  return {
    members: [],
    attendance: [],
    finance: [],
    ministries: [],
    events: [],
    branches: [],
    communication: [],
  };
}

export function addRecord(
  store: ChurchStore,
  module: RecordModule,
  record: ChurchRecord,
): ChurchStore {
  return { ...store, [module]: [...store[module], record] };
}

export function updateRecord(
  store: ChurchStore,
  module: RecordModule,
  id: string,
  fields: Record<string, string>,
): ChurchStore {
  return {
    ...store,
    [module]: store[module].map((record) =>
      record.id === id ? { ...record, fields: { ...record.fields, ...fields } } : record,
    ),
  };
}

export function deleteRecord(
  store: ChurchStore,
  module: RecordModule,
  id: string,
): ChurchStore {
  return { ...store, [module]: store[module].filter((record) => record.id !== id) };
}

export function filterRecords(
  records: ChurchRecord[],
  query: string,
  field?: string,
  value?: string,
): ChurchRecord[] {
  const search = query.trim().toLocaleLowerCase();
  return records.filter((record) => {
    const matchesSearch =
      search.length === 0 ||
      Object.values(record.fields).some((entry) => entry.toLocaleLowerCase().includes(search));
    const matchesFilter = !field || !value || record.fields[field] === value;
    return matchesSearch && matchesFilter;
  });
}