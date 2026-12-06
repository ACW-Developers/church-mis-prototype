import type { ReactNode } from "react";
import worshipImage from "@/assets/auth.jpg";

interface AuthLayoutProps {
  title: string;
  subtitle: string;
  children: ReactNode;
  footer: ReactNode;
}

export function AuthLayout({ title, subtitle, children, footer }: AuthLayoutProps) {
  return (
    <div className="grid min-h-screen bg-background lg:grid-cols-[1.05fr_1fr]">
      {/* Worship image - hidden on mobile and tablet */}
      <aside className="relative hidden min-h-screen items-end overflow-hidden p-12 text-worship-foreground lg:flex">
        <img
          src={worshipImage}
          alt="Congregation with hands raised during worship"
          className="absolute inset-0 h-full w-full object-cover object-center"
          fetchPriority="high"
        />

        {/* Image overlay */}
        <div className="absolute inset-0 bg-worship-scrim" aria-hidden="true" />

        {/* Image text */}
        <h2 className="relative z-10 max-w-lg text-4xl font-semibold leading-tight tracking-normal xl:text-5xl">
          Caring for your church family starts here
        </h2>
      </aside>

      {/* Authentication section */}
      <main className="flex min-h-screen min-w-0 flex-col items-center justify-center bg-warm-glow px-4 py-8 sm:px-8 sm:py-10">
        <div className="w-full max-w-md">
          {/* Authentication card */}
          <div className="rounded-3xl border border-border bg-card p-6 shadow-soft sm:p-8">
            <h1 className="text-3xl font-semibold text-foreground">{title}</h1>

            <p className="mt-2 text-sm text-muted-foreground sm:text-base">{subtitle}</p>

            <div className="mt-6">{children}</div>
          </div>

          {/* Footer */}
          <div className="mt-6 text-center text-sm text-muted-foreground">{footer}</div>
        </div>
      </main>
    </div>
  );
}
