import { createFileRoute, Link } from "@tanstack/react-router";
import { format, isValid, parseISO } from "date-fns";
import {
  Activity,
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  Circle,
  CircleDollarSign,
  UsersRound,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { recordModules, summarizeFinance } from "@/lib/church-data";
import { churchModules, type AppPath } from "@/lib/church-modules";
import { formatMoney, useChurchSettings } from "@/lib/church-settings";
import { useChurchStore } from "@/lib/church-store";
import { pageHead } from "@/lib/page-head";

export const Route = createFileRoute("/dashboard")({
  head: () =>
    pageHead("Dashboard", "A warm overview of your church's members, gatherings and giving."),
  component: DashboardPage,
});

function prettyDate(value: string | undefined) {
  if (!value) return "No date";
  const date = parseISO(value);
  return isValid(date) ? format(date, "EEE, d MMM yyyy") : value;
}

function DashboardPage() {
  const { store } = useChurchStore();
  const { settings } = useChurchSettings();
  const finance = summarizeFinance(store.finance);
  const firstName = settings.adminName.trim().split(/\s+/)[0] ?? "";

  const latestAttendance = [...store.attendance].sort((a, b) =>
    (b.fields["date"] ?? "").localeCompare(a.fields["date"] ?? ""),
  )[0];
  const today = format(new Date(), "yyyy-MM-dd");
  const upcoming = store.events
    .filter(
      (event) => (event.fields["date"] ?? "") >= today && event.fields["status"] !== "Cancelled",
    )
    .sort((a, b) => (a.fields["date"] ?? "").localeCompare(b.fields["date"] ?? ""));

  const stats: {
    label: string;
    value: string;
    hint: string;
    icon: typeof UsersRound;
    href: AppPath;
  }[] = [
    {
      label: "Members & visitors",
      value: String(store.members.length),
      hint: store.members.length === 0 ? "Add your first member" : "People in your church family",
      icon: UsersRound,
      href: "/members",
    },
    {
      label: "Latest attendance",
      value: latestAttendance?.fields["count"] ?? "-",
      hint: latestAttendance
        ? prettyDate(latestAttendance.fields["date"])
        : "No services recorded yet",
      icon: Activity,
      href: "/attendance",
    },
    {
      label: "Balance",
      value: formatMoney(finance.balance, settings.currency),
      hint: store.finance.length === 0 ? "No giving recorded yet" : "Giving minus expenditure",
      icon: CircleDollarSign,
      href: "/finance",
    },
    {
      label: "Upcoming events",
      value: String(upcoming.length),
      hint: upcoming.length === 0 ? "Nothing scheduled yet" : "On the calendar",
      icon: CalendarDays,
      href: "/events",
    },
  ];

  const steps: { label: string; done: boolean; href: AppPath }[] = [
    {
      label: "Add your first branch or campus",
      done: store.branches.length > 0,
      href: "/branches",
    },
    { label: "Welcome your first member", done: store.members.length > 0, href: "/members" },
    { label: "Set up a ministry team", done: store.ministries.length > 0, href: "/ministries" },
    { label: "Schedule an upcoming event", done: store.events.length > 0, href: "/events" },
    {
      label: "Record a service attendance",
      done: store.attendance.length > 0,
      href: "/attendance",
    },
    { label: "Record tithes or offerings", done: store.finance.length > 0, href: "/finance" },
  ];
  const doneCount = steps.filter((step) => step.done).length;

  const recent = recordModules
    .flatMap((key) => store[key].map((record) => ({ key, record })))
    .sort((a, b) => b.record.createdAt.localeCompare(a.record.createdAt))
    .slice(0, 6);

  return (
    <>
      <section className="relative overflow-hidden rounded-3xl bg-warm-gradient p-6 text-primary-foreground shadow-soft sm:p-8">
        <div className="pointer-events-none absolute -right-16 -top-20 size-72 rounded-full bg-primary-foreground/10 blur-2xl" />
        <div className="relative flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div className="min-w-0">
            <p className="text-sm font-medium text-primary-foreground/85">{settings.churchName}</p>
            <h1 className="mt-2 text-3xl font-semibold sm:text-4xl">
              Welcome{firstName ? `, ${firstName}` : ""} - it's good to have you here.
            </h1>
            <p className="mt-3 max-w-xl text-sm text-primary-foreground/90 sm:text-base">
              Here's a gentle overview of your church family, gatherings and giving.
            </p>
          </div>
          <div className="flex shrink-0 flex-col gap-2 sm:flex-row">
            <Button asChild variant="secondary" className="h-11 rounded-xl px-5">
              <Link to="/members">Add a member</Link>
            </Button>
            <Button
              asChild
              variant="outline"
              className="h-11 rounded-xl border-primary-foreground/40 bg-transparent px-5 text-primary-foreground hover:bg-primary-foreground/15 hover:text-primary-foreground"
            >
              <Link to="/events">Plan an event</Link>
            </Button>
          </div>
        </div>
      </section>

      <section aria-label="Overview" className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => (
          <Link
            key={stat.label}
            to={stat.href}
            className="group rounded-3xl border border-border bg-card p-5 shadow-soft transition-transform hover:-translate-y-0.5 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring"
          >
            <div className="flex items-center justify-between gap-3">
              <span className="inline-flex size-11 items-center justify-center rounded-2xl bg-accent text-accent-foreground">
                <stat.icon className="size-5" aria-hidden="true" />
              </span>
              <ArrowRight
                className="size-4 text-muted-foreground transition-transform group-hover:translate-x-1"
                aria-hidden="true"
              />
            </div>
            <p className="mt-4 text-sm text-muted-foreground">{stat.label}</p>
            <p className="mt-1 truncate font-display text-3xl font-semibold text-foreground">
              {stat.value}
            </p>
            <p className="mt-1 truncate text-xs text-muted-foreground">{stat.hint}</p>
          </Link>
        ))}
      </section>

      <div className="grid gap-6 lg:grid-cols-3">
        <section className="rounded-3xl border border-border bg-card p-6 shadow-soft lg:col-span-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-xl font-semibold text-foreground">Getting started</h2>
            <p className="text-sm text-muted-foreground">
              {doneCount} of {steps.length} done
            </p>
          </div>
          <div
            className="mt-4 h-2 overflow-hidden rounded-full bg-muted"
            role="progressbar"
            aria-label="Getting started progress"
            aria-valuemin={0}
            aria-valuemax={steps.length}
            aria-valuenow={doneCount}
          >
            <div
              className="h-full rounded-full bg-warm-gradient transition-all"
              style={{ width: `${(doneCount / steps.length) * 100}%` }}
            />
          </div>
          <ul className="mt-5 grid gap-2 sm:grid-cols-2">
            {steps.map((step) => (
              <li key={step.label}>
                <Link
                  to={step.href}
                  className="flex items-center gap-3 rounded-2xl border border-border bg-background px-4 py-3 text-sm transition-colors hover:bg-accent focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring"
                >
                  {step.done ? (
                    <CheckCircle2 className="size-5 shrink-0 text-success" aria-hidden="true" />
                  ) : (
                    <Circle className="size-5 shrink-0 text-muted-foreground" aria-hidden="true" />
                  )}
                  <span
                    className={
                      step.done
                        ? "min-w-0 text-muted-foreground line-through"
                        : "min-w-0 text-foreground"
                    }
                  >
                    {step.label}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section className="rounded-3xl border border-border bg-card p-6 shadow-soft">
          <h2 className="text-xl font-semibold text-foreground">Upcoming events</h2>
          {upcoming.length === 0 ? (
            <div className="mt-4 rounded-2xl bg-muted p-5 text-sm text-muted-foreground">
              <p>Your calendar is open. Plan a gathering and it will show up here.</p>
              <Button asChild variant="outline" className="mt-4 h-10 rounded-xl">
                <Link to="/events">Go to events</Link>
              </Button>
            </div>
          ) : (
            <ul className="mt-4 space-y-3">
              {upcoming.slice(0, 4).map((event) => (
                <li key={event.id} className="rounded-2xl bg-muted px-4 py-3">
                  <p className="truncate font-medium text-foreground">{event.fields["name"]}</p>
                  <p className="text-xs text-muted-foreground">
                    {prettyDate(event.fields["date"])}
                    {event.fields["location"] ? ` · ${event.fields["location"]}` : ""}
                  </p>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>

      <section className="rounded-3xl border border-border bg-card p-6 shadow-soft">
        <h2 className="text-xl font-semibold text-foreground">Recent activity</h2>
        {recent.length === 0 ? (
          <p className="mt-3 text-sm text-muted-foreground">
            As you add members, events and giving, the latest updates will gather here.
          </p>
        ) : (
          <ul className="mt-4 divide-y divide-border">
            {recent.map(({ key, record }) => {
              const config = churchModules[key];
              const titleKey = config.columns[0]?.key ?? "name";
              const field = config.fields.find((entry) => entry.name === titleKey);
              const raw = record.fields[titleKey];
              const title = field?.type === "date" ? prettyDate(raw) : raw || config.singular;
              return (
                <li key={record.id} className="flex items-center gap-3 py-3">
                  <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-xl bg-accent text-accent-foreground">
                    <config.icon className="size-4" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium text-foreground">{title}</p>
                    <p className="text-xs text-muted-foreground">
                      Added to {config.title.toLowerCase()}
                    </p>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </section>
    </>
  );
}
