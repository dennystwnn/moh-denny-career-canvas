import type { ReactNode } from "react";

export function Section({
  id,
  index,
  title,
  children,
}: {
  id: string;
  index: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-24 border-t border-rule py-14 md:py-16">
      <div className="grid gap-6 md:grid-cols-[11rem_1fr] md:gap-10">
        <div>
          <p className="eyebrow">{index}</p>
          <h2 className="mt-2 font-display text-2xl font-medium text-foreground md:text-3xl">
            {title}
          </h2>
        </div>
        <div>{children}</div>
      </div>
    </section>
  );
}
