import type { ReactNode } from "react";

export function PageHeader({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: string;
  children?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden border-b border-border bg-hero">
      <div className="mx-auto max-w-6xl px-6 pb-14 pt-16 md:pb-20 md:pt-24">
        <p className="eyebrow animate-rise">{eyebrow}</p>
        <h1 className="animate-rise mt-4 max-w-3xl font-display text-5xl leading-[1.05] tracking-tight text-foreground text-glow md:text-6xl [animation-delay:80ms]">
          {title}
        </h1>
        {children && (
          <div className="animate-rise mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground [animation-delay:160ms]">
            {children}
          </div>
        )}
      </div>
    </section>
  );
}
