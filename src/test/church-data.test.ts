import { describe, expect, it } from "vitest";

import {
  addRecord,
  createEmptyChurchStore,
  deleteRecord,
  filterRecords,
  updateRecord,
} from "@/lib/church-data";

describe("church records", () => {
  it("starts with no fabricated records in any module", () => {
    const store = createEmptyChurchStore();

    expect(Object.values(store).every((records) => records.length === 0)).toBe(true);
  });

  it("creates, edits, searches, filters, and removes a record immutably", () => {
    const empty = createEmptyChurchStore();
    const initial = addRecord(empty, "members", {
      id: "member-1",
      createdAt: "2026-12-06T00:00:00.000Z",
      fields: { name: "Jordan Lee", status: "Active" },
    });
    const edited = updateRecord(initial, "members", "member-1", { status: "Visitor" });

    expect(initial.members[0]?.fields["status"]).toBe("Active");
    expect(filterRecords(edited.members, "jordan", "status", "Visitor")).toHaveLength(1);
    expect(filterRecords(edited.members, "jordan", "status", "Active")).toHaveLength(0);
    expect(deleteRecord(edited, "members", "member-1").members).toHaveLength(0);
  });
});