import type { ReactNode } from "react";

import worshipAsset from "@/assets/church-worship.jpg.asset.json";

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
  return (
    <div className="grid min-h-screen bg-background lg:grid-cols-[1.05fr_1fr]">
      <aside className="relative flex min-h-64 items-end overflow-hidden p-6 text-worship-foreground sm:min-h-80 sm:p-10 lg:min-h-screen lg:p-12">
        <img
          src={worshipAsset.url}
          alt="Congregation with hands raised during worship"
          className="absolute inset-0 h-full w-full object-cover"
          fetchPriority="high"
        />
        <div className="absolute inset-0 bg-worship-scrim" aria-hidden="true" />
        <h2 className="relative max-w-lg text-3xl font-semibold leading-tight tracking-normal sm:text-4xl xl:text-5xl">
          Caring for your church family starts here
        </h2>
      </aside>

      <main className="flex min-w-0 flex-col items-center justify-center bg-warm-glow px-4 py-10 sm:px-8">
        <div className="w-full max-w-md">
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
