import { CalendarHeart, HandCoins, HeartHandshake } from "lucide-react";
import type { ReactNode } from "react";

import { BrandMark } from "@/components/brand-mark";
import { useChurchSettings } from "@/lib/church-settings";

const highlights = [
  { icon: HeartHandshake, text: "Know every member and visitor by name" },
  { icon: CalendarHeart, text: "Keep services, ministries and gatherings on track" },
  { icon: HandCoins, text: "Steward tithes, offerings and spending with clarity" },
];

export function AuthLayout({
  title,
  subtitle,
  children,
  footer,
}: {
  title: string;
  subtitle: string;
  children: ReactNode;
  footer: ReactNode;
}) {
  const { settings } = useChurchSettings();

  return (
    <div className="grid min-h-screen bg-background lg:grid-cols-[1.05fr_1fr]">
      <aside className="relative hidden overflow-hidden bg-warm-gradient p-12 text-primary-foreground lg:flex lg:flex-col lg:justify-between">
        <div className="pointer-events-none absolute -right-24 -top-24 size-96 rounded-full bg-primary-foreground/10 blur-2xl" />
        <div className="pointer-events-none absolute -bottom-32 -left-20 size-[28rem] rounded-full bg-primary-foreground/10 blur-3xl" />
        <div className="relative flex items-center gap-3">
          <BrandMark soft />
          <span className="font-display text-xl font-semibold">{settings.churchName}</span>
        </div>
        <div className="relative max-w-lg">
          <p className="text-sm font-medium uppercase tracking-widest text-primary-foreground/80">
            Welcome home
          </p>
          <h2 className="mt-4 text-4xl font-semibold leading-tight xl:text-5xl">
            Caring for your church family starts here.
          </h2>
          <ul className="mt-10 space-y-4">
            {highlights.map((item) => (
              <li key={item.text} className="flex items-center gap-4 text-base">
                <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary-foreground/15">
                  <item.icon className="size-5" aria-hidden="true" />
                </span>
                {item.text}
              </li>
            ))}
          </ul>
        </div>
        <p className="relative text-sm text-primary-foreground/80">
          One calm place for your whole church office.
        </p>
      </aside>

      <main className="flex min-w-0 flex-col items-center justify-center bg-warm-glow px-4 py-10 sm:px-8">
        <div className="w-full max-w-md">
          <div className="mb-8 flex items-center gap-3 lg:hidden">
            <BrandMark />
            <span className="min-w-0 truncate font-display text-lg font-semibold text-foreground">
              {settings.churchName}
            </span>
          </div>
          <div className="rounded-3xl border border-border bg-card p-6 shadow-soft sm:p-8">
            <h1 className="text-3xl font-semibold text-foreground">{title}</h1>
            <p className="mt-2 text-sm text-muted-foreground sm:text-base">{subtitle}</p>
            <div className="mt-6">{children}</div>
          </div>
          <div className="mt-6 text-center text-sm text-muted-foreground">{footer}</div>
          <p className="mt-6 rounded-2xl bg-secondary px-4 py-3 text-center text-xs text-secondary-foreground">
            Preview mode: accounts aren't connected yet, so any details will open the dashboard.
          </p>
        </div>
      </main>
    </div>
  );
}
