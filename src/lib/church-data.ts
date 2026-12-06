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

export type FinanceSummary = {
  income: number;
  expenses: number;
  balance: number;
  byCategory: Record<string, number>;
};

/** Tithes, offerings and donations count as income; expenditure is subtracted. */
export function summarizeFinance(records: ChurchRecord[]): FinanceSummary {
  let income = 0;
  let expenses = 0;
  const byCategory: Record<string, number> = {};
  for (const record of records) {
    const amount = Number(record.fields["amount"] ?? 0);
    if (!Number.isFinite(amount)) continue;
    const category = record.fields["category"] || "Other";
    byCategory[category] = (byCategory[category] ?? 0) + amount;
    if (category === "Expenditure") expenses += amount;
    else income += amount;
  }
  return { income, expenses, balance: income - expenses, byCategory };
}

/** Adds up records per value of a field; `weightField` sums that number instead of counting. */
export function tallyBy(
  records: ChurchRecord[],
  field: string,
  weightField?: string,
): [string, number][] {
  const totals: Record<string, number> = {};
  for (const record of records) {
    const label = record.fields[field] || "Not set";
    const weight = weightField ? Number(record.fields[weightField] ?? 0) : 1;
    totals[label] = (totals[label] ?? 0) + (Number.isFinite(weight) ? weight : 0);
  }
  return Object.entries(totals).sort((a, b) => b[1] - a[1]);
}
