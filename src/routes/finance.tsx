import { createFileRoute } from "@tanstack/react-router";
import { ArrowDownRight, ArrowUpRight, Wallet } from "lucide-react";

import { ModulePage } from "@/components/module-page";
import { summarizeFinance } from "@/lib/church-data";
import { formatMoney, useChurchSettings } from "@/lib/church-settings";
import { useChurchStore } from "@/lib/church-store";
import { validateModuleSearch } from "@/lib/module-search";
import { pageHead } from "@/lib/page-head";

export const Route = createFileRoute("/finance")({
  validateSearch: validateModuleSearch,
  head: () =>
    pageHead("Finance", "Record tithes, offerings, donations and expenditure with clarity."),
  component: FinancePage,
});

function FinancePage() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const { store } = useChurchStore();
  const { settings } = useChurchSettings();
  const summary = summarizeFinance(store.finance);
  const cards = [
    {
      label: "Total giving",
      value: summary.income,
      icon: ArrowUpRight,
      tone: "bg-success-soft text-success",
    },
    {
      label: "Expenditure",
      value: summary.expenses,
      icon: ArrowDownRight,
      tone: "bg-accent text-accent-foreground",
    },
    {
      label: "Balance",
      value: summary.balance,
      icon: Wallet,
      tone: "bg-warm-gradient text-primary-foreground",
    },
  ];

  return (
    <ModulePage
      moduleKey="finance"
      search={search}
      onSearchChange={(next) => navigate({ to: ".", search: next, replace: true })}
      summary={
        <div className="grid gap-4 sm:grid-cols-3">
          {cards.map((card) => (
            <div
              key={card.label}
              className="flex items-center gap-4 rounded-3xl border border-border bg-card p-5 shadow-soft"
            >
              <span
                className={`inline-flex size-12 shrink-0 items-center justify-center rounded-2xl ${card.tone}`}
              >
                <card.icon className="size-5" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <p className="text-sm text-muted-foreground">{card.label}</p>
                <p className="truncate font-display text-2xl font-semibold text-foreground">
                  {formatMoney(card.value, settings.currency)}
                </p>
              </div>
            </div>
          ))}
        </div>
      }
    />
  );
}
