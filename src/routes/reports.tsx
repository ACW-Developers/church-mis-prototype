import { createFileRoute, Link } from "@tanstack/react-router";
import { BarChart3 } from "lucide-react";

import { PageIntro } from "@/components/page-intro";
import { recordModules, summarizeFinance, tallyBy } from "@/lib/church-data";
import { churchModules, type AppPath } from "@/lib/church-modules";
import { formatMoney, useChurchSettings } from "@/lib/church-settings";
import { useChurchStore } from "@/lib/church-store";
import { pageHead } from "@/lib/page-head";

export const Route = createFileRoute("/reports")({
  head: () =>
    pageHead(
      "Reports & analytics",
      "See membership, attendance, giving and event summaries at a glance.",
    ),
  component: ReportsPage,
});

function Breakdown({
  title,
  entries,
  format,
  emptyText,
  href,
  linkLabel,
}: {
  title: string;
  entries: [string, number][];
  format: (value: number) => string;
  emptyText: string;
  href: AppPath;
  linkLabel: string;
}) {
  const max = Math.max(1, ...entries.map((entry) => entry[1]));
  return (
    <section className="rounded-3xl border border-border bg-card p-6 shadow-soft">
      <h2 className="text-xl font-semibold text-foreground">{title}</h2>
      {entries.length === 0 ? (
        <p className="mt-3 text-sm text-muted-foreground">
          {emptyText}{" "}
          <Link to={href} className="font-medium text-primary underline-offset-4 hover:underline">
            {linkLabel}
          </Link>
        </p>
      ) : (
        <ul className="mt-5 space-y-4">
          {entries.map(([label, value]) => (
            <li key={label}>
              <div className="flex items-baseline justify-between gap-3 text-sm">
                <span className="min-w-0 truncate text-foreground">{label}</span>
                <span className="shrink-0 font-semibold text-foreground">{format(value)}</span>
              </div>
              <div className="mt-2 h-2.5 overflow-hidden rounded-full bg-muted">
                <div
                  className="h-full rounded-full bg-warm-gradient"
                  style={{ width: `${Math.max(4, (value / max) * 100)}%` }}
                />
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

function ReportsPage() {
  const { store } = useChurchStore();
  const { settings } = useChurchSettings();
  const finance = summarizeFinance(store.finance);
  const count = (value: number) => value.toLocaleString("en");
  const money = (value: number) => formatMoney(value, settings.currency);

  return (
    <>
      <PageIntro
        icon={BarChart3}
        title="Reports & analytics"
        description="Summaries update as soon as you add or change a record."
      />

      <section
        aria-label="Record totals"
        className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-7"
      >
        {recordModules.map((key) => {
          const config = churchModules[key];
          return (
            <div key={key} className="rounded-2xl border border-border bg-card p-4 shadow-soft">
              <config.icon className="size-5 text-primary" aria-hidden="true" />
              <p className="mt-3 font-display text-2xl font-semibold text-foreground">
                {store[key].length}
              </p>
              <p className="truncate text-xs text-muted-foreground">{config.title}</p>
            </div>
          );
        })}
      </section>

      <div className="grid gap-6 lg:grid-cols-2">
        <Breakdown
          title="Finance by category"
          entries={Object.entries(finance.byCategory).sort((a, b) => b[1] - a[1])}
          format={money}
          emptyText="No transactions recorded yet."
          href="/finance"
          linkLabel="Add a transaction"
        />
        <Breakdown
          title="People by relationship"
          entries={tallyBy(store.members, "status")}
          format={count}
          emptyText="No members added yet."
          href="/members"
          linkLabel="Add a member"
        />
        <Breakdown
          title="Attendance by service"
          entries={tallyBy(store.attendance, "service", "count")}
          format={count}
          emptyText="No attendance recorded yet."
          href="/attendance"
          linkLabel="Record attendance"
        />
        <Breakdown
          title="Events by status"
          entries={tallyBy(store.events, "status")}
          format={count}
          emptyText="No events planned yet."
          href="/events"
          linkLabel="Create an event"
        />
      </div>
    </>
  );
}
