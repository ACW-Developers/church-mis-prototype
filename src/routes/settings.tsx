import { createFileRoute } from "@tanstack/react-router";
import { Settings2 } from "lucide-react";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";

import { PageIntro } from "@/components/page-intro";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { currencyOptions, useChurchSettings } from "@/lib/church-settings";
import { pageHead } from "@/lib/page-head";

export const Route = createFileRoute("/settings")({
  head: () => pageHead("Settings", "Update your church profile, contact details and currency."),
  component: SettingsPage,
});

function SettingsPage() {
  const { settings, updateSettings } = useChurchSettings();
  const [draft, setDraft] = useState(settings);
  const [error, setError] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!draft.churchName.trim()) {
      setError("Church name is required.");
      return;
    }
    setError("");
    updateSettings({ ...draft, churchName: draft.churchName.trim() });
    toast.success("Settings saved");
  }

  const text = (
    key: "churchName" | "adminName" | "email" | "phone",
    label: string,
    type = "text",
  ) => (
    <div className="space-y-2">
      <Label htmlFor={`settings-${key}`}>{label}</Label>
      <Input
        id={`settings-${key}`}
        type={type}
        value={draft[key]}
        className="h-11 rounded-xl"
        onChange={(event) => setDraft((current) => ({ ...current, [key]: event.target.value }))}
      />
    </div>
  );

  return (
    <>
      <PageIntro
        icon={Settings2}
        title="Settings"
        description="Make this space feel like your church."
      />
      <form
        onSubmit={handleSubmit}
        noValidate
        className="max-w-3xl space-y-6 rounded-3xl border border-border bg-card p-6 shadow-soft sm:p-8"
      >
        <div>
          <h2 className="text-xl font-semibold text-foreground">Church profile</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Your church name appears in the menu and on the sign-in page.
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {text("churchName", "Church name")}
          {text("adminName", "Your name")}
          {text("email", "Office email", "email")}
          {text("phone", "Office phone", "tel")}
          <div className="space-y-2 sm:col-span-2">
            <Label htmlFor="settings-address">Address</Label>
            <Textarea
              id="settings-address"
              value={draft.address}
              className="rounded-xl"
              onChange={(event) =>
                setDraft((current) => ({ ...current, address: event.target.value }))
              }
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="settings-currency">Currency</Label>
            <Select
              value={draft.currency}
              onValueChange={(currency) => setDraft((current) => ({ ...current, currency }))}
            >
              <SelectTrigger id="settings-currency" className="h-11 rounded-xl">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {currencyOptions.map((option) => (
                  <SelectItem key={option} value={option}>
                    {option}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
        {error ? <p className="text-sm text-destructive">{error}</p> : null}
        <div className="flex flex-col gap-2 sm:flex-row sm:justify-end">
          <Button
            type="button"
            variant="outline"
            className="h-11 rounded-xl"
            onClick={() => {
              setDraft(settings);
              setError("");
            }}
          >
            Reset
          </Button>
          <Button type="submit" className="h-11 rounded-xl px-6 shadow-soft">
            Save settings
          </Button>
        </div>
      </form>
    </>
  );
}
