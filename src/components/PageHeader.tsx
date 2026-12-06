import type { ReactNode } from "react";

// Reusable title block used at the top of every inner page.
export function PageHeader({
  eyebrow,
  title,
  text,
  icon,
}: {
  eyebrow: string;
  title: string;
  text: string;
  icon: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden border-b border-border bg-hero bg-emergency-grid text-foreground">
      <div className="mx-auto max-w-6xl animate-fade-up px-4 py-12 md:py-14">
        <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-emergency/35 bg-accent px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-accent-foreground">
          <span className="h-2 w-2 animate-pulse rounded-full bg-emergency" />
          {icon} {eyebrow}
        </div>
        <h1 className="text-3xl font-bold tracking-tight md:text-5xl">{title}</h1>
        <p className="mt-3 max-w-2xl text-base text-muted-foreground md:text-lg">{text}</p>
      </div>
    </section>
  );
}

export function DemoNotice() {
  return (
    <div className="mx-auto mt-6 max-w-6xl px-4">
      <p className="rounded-2xl border border-warning/40 bg-warning/10 px-4 py-3 text-xs font-medium text-foreground">
        ⚠️ Demo data only. Life Link is an educational prototype and does not contact real emergency services.
      </p>
    </div>
  );
}
