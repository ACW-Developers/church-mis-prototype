import { format, isValid, parseISO } from "date-fns";
import { Pencil, Plus, Search, Trash2 } from "lucide-react";
import { useState, type FormEvent, type ReactNode } from "react";
import { toast } from "sonner";

import { PageIntro } from "@/components/page-intro";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Textarea } from "@/components/ui/textarea";
import { filterRecords, type ChurchRecord, type RecordModule } from "@/lib/church-data";
import { churchModules, type ChurchField, type ChurchModule } from "@/lib/church-modules";
import { formatMoney, useChurchSettings } from "@/lib/church-settings";
import { useChurchStore } from "@/lib/church-store";
import type { ModuleSearch } from "@/lib/module-search";

function displayValue(
  field: ChurchField | undefined,
  value: string | undefined,
  currency: string,
): ReactNode {
  if (!value) return <span className="text-muted-foreground">-</span>;
  if (field?.name === "amount") return formatMoney(Number(value), currency);
  if (field?.type === "date") {
    const date = parseISO(value);
    return isValid(date) ? format(date, "d MMM yyyy") : value;
  }
  if (field?.type === "select") {
    return (
      <Badge variant="secondary" className="rounded-full font-medium">
        {value}
      </Badge>
    );
  }
  return value;
}

function plainValue(field: ChurchField | undefined, value: string | undefined) {
  if (!value) return "this record";
  if (field?.type === "date") {
    const date = parseISO(value);
    return isValid(date) ? format(date, "d MMM yyyy") : value;
  }
  return value;
}

function RecordForm({
  config,
  record,
  onSave,
  onCancel,
}: {
  config: ChurchModule;
  record: ChurchRecord | null;
  onSave: (fields: Record<string, string>) => void;
  onCancel: () => void;
}) {
  const [values, setValues] = useState<Record<string, string>>(() =>
    Object.fromEntries(
      config.fields.map((field) => [field.name, record?.fields[field.name] ?? ""]),
    ),
  );
  const [errors, setErrors] = useState<Record<string, string>>({});

  function setValue(name: string, value: string) {
    setValues((current) => ({ ...current, [name]: value }));
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors: Record<string, string> = {};
    for (const field of config.fields) {
      const value = (values[field.name] ?? "").trim();
      if (field.required && !value) {
        nextErrors[field.name] = `${field.label} is required.`;
      } else if (value && field.type === "number" && !(Number(value) >= 0)) {
        nextErrors[field.name] = `${field.label} must be zero or more.`;
      } else if (value && field.type === "email" && !/^\S+@\S+\.\S+$/.test(value)) {
        nextErrors[field.name] = "Enter a valid email address.";
      }
    }
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;
    onSave(
      Object.fromEntries(
        config.fields.map((field) => [field.name, (values[field.name] ?? "").trim()]),
      ),
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <div className="grid gap-4 sm:grid-cols-2">
        {config.fields.map((field) => {
          const id = `${config.key}-${field.name}`;
          const value = values[field.name] ?? "";
          const error = errors[field.name];
          const invalid = error ? true : undefined;
          return (
            <div
              key={field.name}
              className={field.type === "textarea" ? "space-y-2 sm:col-span-2" : "space-y-2"}
            >
              <Label htmlFor={id}>
                {field.label}
                {field.required ? <span className="text-destructive"> *</span> : null}
              </Label>
              {field.type === "select" ? (
                <Select value={value} onValueChange={(next) => setValue(field.name, next)}>
                  <SelectTrigger id={id} aria-invalid={invalid} className="h-11 rounded-xl">
                    <SelectValue placeholder="Choose one" />
                  </SelectTrigger>
                  <SelectContent>
                    {(field.options ?? []).map((option) => (
                      <SelectItem key={option} value={option}>
                        {option}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              ) : field.type === "textarea" ? (
                <Textarea
                  id={id}
                  value={value}
                  aria-invalid={invalid}
                  onChange={(event) => setValue(field.name, event.target.value)}
                  className="rounded-xl"
                />
              ) : (
                <Input
                  id={id}
                  type={field.type}
                  value={value}
                  aria-invalid={invalid}
                  min={field.type === "number" ? 0 : undefined}
                  step={field.name === "amount" ? "0.01" : undefined}
                  onChange={(event) => setValue(field.name, event.target.value)}
                  className="h-11 rounded-xl"
                />
              )}
              {error ? <p className="text-sm text-destructive">{error}</p> : null}
            </div>
          );
        })}
      </div>
      <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
        <Button type="button" variant="outline" className="h-11 rounded-xl" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit" className="h-11 rounded-xl">
          {record ? "Save changes" : config.addLabel}
        </Button>
      </div>
    </form>
  );
}

export function ModulePage({
  moduleKey,
  search,
  onSearchChange,
  summary,
}: {
  moduleKey: RecordModule;
  search: ModuleSearch;
  onSearchChange: (next: ModuleSearch) => void;
  summary?: ReactNode;
}) {
  const config = churchModules[moduleKey];
  const { store, createRecord, updateRecord, deleteRecord } = useChurchStore();
  const { settings } = useChurchSettings();
  const records = store[moduleKey];
  const filterField = config.fields.find((field) => field.type === "select");
  const fieldByName = new Map(config.fields.map((field) => [field.name, field]));
  const titleKey = config.columns[0]?.key ?? "name";

  const [query, setQuery] = useState(search.q ?? "");
  const [form, setForm] = useState<{ open: boolean; record: ChurchRecord | null }>({
    open: false,
    record: null,
  });
  const [deleting, setDeleting] = useState<ChurchRecord | null>(null);

  const activeFilter = search.filter ?? "all";
  const visible = filterRecords(
    records,
    query,
    filterField?.name,
    activeFilter === "all" ? undefined : activeFilter,
  );

  function pushSearch(nextQuery: string, nextFilter: string) {
    const next: ModuleSearch = {};
    if (nextQuery.trim()) next.q = nextQuery;
    if (nextFilter !== "all") next.filter = nextFilter;
    onSearchChange(next);
  }

  function handleSave(fields: Record<string, string>) {
    if (form.record) {
      updateRecord(moduleKey, form.record.id, fields);
      toast.success("Changes saved");
    } else {
      createRecord(moduleKey, fields);
      toast.success(`Added to ${config.title.toLowerCase()}`);
    }
    setForm({ open: false, record: null });
  }

  function confirmDelete() {
    if (!deleting) return;
    deleteRecord(moduleKey, deleting.id);
    toast.success("Removed");
    setDeleting(null);
  }

  const addButton = (
    <Button
      className="h-11 w-full rounded-xl px-5 shadow-soft sm:w-auto"
      onClick={() => setForm({ open: true, record: null })}
    >
      <Plus aria-hidden="true" />
      {config.addLabel}
    </Button>
  );

  const rowActions = (record: ChurchRecord) => {
    const name = plainValue(fieldByName.get(titleKey), record.fields[titleKey]);
    return (
      <div className="flex shrink-0 justify-end gap-1">
        <Button
          variant="ghost"
          size="icon"
          className="rounded-xl"
          aria-label={`Edit ${name}`}
          onClick={() => setForm({ open: true, record })}
        >
          <Pencil aria-hidden="true" />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          className="rounded-xl text-destructive hover:text-destructive"
          aria-label={`Delete ${name}`}
          onClick={() => setDeleting(record)}
        >
          <Trash2 aria-hidden="true" />
        </Button>
      </div>
    );
  };

  return (
    <>
      <PageIntro
        icon={config.icon}
        title={config.title}
        description={config.description}
        action={addButton}
      />

      {summary}

      {records.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-border bg-card px-6 py-14 text-center">
          <span className="mx-auto inline-flex size-16 items-center justify-center rounded-full bg-accent text-accent-foreground">
            <config.icon className="size-7" aria-hidden="true" />
          </span>
          <h2 className="mt-5 text-xl font-semibold text-foreground">
            Nothing here yet - let's begin
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-muted-foreground">
            Add your first {config.singular} and it will appear here, ready to search, update and
            review.
          </p>
          <div className="mt-6 flex justify-center">{addButton}</div>
        </div>
      ) : (
        <section className="rounded-3xl border border-border bg-card shadow-soft">
          <div className="flex flex-col gap-3 border-b border-border p-4 sm:flex-row sm:items-center">
            <div className="relative min-w-0 flex-1">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
                aria-hidden="true"
              />
              <Input
                type="search"
                value={query}
                aria-label={`Search ${config.title.toLowerCase()}`}
                placeholder={`Search ${config.title.toLowerCase()}…`}
                className="h-11 rounded-xl pl-10"
                onChange={(event) => {
                  setQuery(event.target.value);
                  pushSearch(event.target.value, activeFilter);
                }}
              />
            </div>
            {filterField ? (
              <Select value={activeFilter} onValueChange={(next) => pushSearch(query, next)}>
                <SelectTrigger
                  className="h-11 w-full rounded-xl sm:w-52"
                  aria-label={`Filter by ${filterField.label.toLowerCase()}`}
                >
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Any {filterField.label.toLowerCase()}</SelectItem>
                  {(filterField.options ?? []).map((option) => (
                    <SelectItem key={option} value={option}>
                      {option}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            ) : null}
            <p className="shrink-0 text-sm text-muted-foreground" aria-live="polite">
              {visible.length} of {records.length}
            </p>
          </div>

          {visible.length === 0 ? (
            <div className="px-6 py-12 text-center">
              <p className="font-medium text-foreground">No matches found</p>
              <p className="mt-1 text-sm text-muted-foreground">
                Try a different search or clear the filter.
              </p>
              <Button
                variant="outline"
                className="mt-4 h-10 rounded-xl"
                onClick={() => {
                  setQuery("");
                  onSearchChange({});
                }}
              >
                Clear search and filter
              </Button>
            </div>
          ) : (
            <>
              <div className="hidden md:block">
                <Table>
                  <TableHeader>
                    <TableRow>
                      {config.columns.map((column) => (
                        <TableHead key={column.key} className="px-4">
                          {column.label}
                        </TableHead>
                      ))}
                      <TableHead className="px-4 text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {visible.map((record) => (
                      <TableRow key={record.id}>
                        {config.columns.map((column, index) => (
                          <TableCell
                            key={column.key}
                            className={index === 0 ? "px-4 font-medium" : "px-4"}
                          >
                            {displayValue(
                              fieldByName.get(column.key),
                              record.fields[column.key],
                              settings.currency,
                            )}
                          </TableCell>
                        ))}
                        <TableCell className="px-4">{rowActions(record)}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>

              <ul className="divide-y divide-border md:hidden">
                {visible.map((record) => (
                  <li key={record.id} className="p-4">
                    <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-2">
                      <p className="min-w-0 truncate pt-1.5 font-semibold text-foreground">
                        {displayValue(
                          fieldByName.get(titleKey),
                          record.fields[titleKey],
                          settings.currency,
                        )}
                      </p>
                      {rowActions(record)}
                    </div>
                    <dl className="mt-2 grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
                      {config.columns.slice(1).map((column) => (
                        <div key={column.key} className="min-w-0">
                          <dt className="text-xs text-muted-foreground">{column.label}</dt>
                          <dd className="mt-0.5 break-words text-foreground">
                            {displayValue(
                              fieldByName.get(column.key),
                              record.fields[column.key],
                              settings.currency,
                            )}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </li>
                ))}
              </ul>
            </>
          )}
        </section>
      )}

      <Dialog
        open={form.open}
        onOpenChange={(open) => setForm((current) => ({ ...current, open }))}
      >
        <DialogContent className="max-h-[90vh] overflow-y-auto rounded-3xl sm:max-w-xl">
          <DialogHeader>
            <DialogTitle className="text-2xl">
              {form.record ? `Edit ${config.singular}` : config.addLabel}
            </DialogTitle>
            <DialogDescription>
              Fields marked with * are needed. Everything else can be added later.
            </DialogDescription>
          </DialogHeader>
          <RecordForm
            key={form.record?.id ?? "new"}
            config={config}
            record={form.record}
            onSave={handleSave}
            onCancel={() => setForm((current) => ({ ...current, open: false }))}
          />
        </DialogContent>
      </Dialog>

      <AlertDialog open={deleting !== null} onOpenChange={(open) => !open && setDeleting(null)}>
        <AlertDialogContent className="rounded-3xl">
          <AlertDialogHeader>
            <AlertDialogTitle>Remove this {config.singular}?</AlertDialogTitle>
            <AlertDialogDescription>
              {plainValue(fieldByName.get(titleKey), deleting?.fields[titleKey])} will be removed
              from {config.title.toLowerCase()}. This can't be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel className="rounded-xl">Keep it</AlertDialogCancel>
            <AlertDialogAction
              className="rounded-xl bg-destructive text-destructive-foreground hover:bg-destructive/90"
              onClick={confirmDelete}
            >
              Remove
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
