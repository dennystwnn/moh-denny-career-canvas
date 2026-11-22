import { createFileRoute } from "@tanstack/react-router";

import { ContactCta } from "@/components/portfolio/ContactCta";
import { PageHeader } from "@/components/portfolio/PageHeader";
import { experiences } from "@/data/profile";
import { pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/pengalaman")({
  head: () => ({
    meta: pageMeta(
      "Pengalaman — Moh. Denny Setiawan",
      "Perjalanan kerja Moh. Denny Setiawan sebagai Staff IT RSUD Nganjuk dan pengembangan dirinya di bidang software testing.",
    ),
  }),
  component: ExperiencePage,
});

function ExperiencePage() {
  return (
    <>
      <PageHeader eyebrow="Pengalaman" title="Perjalanan kerja & belajar">
        Dari mendukung operasional rumah sakit hingga terus mengasah keterampilan baru.
      </PageHeader>

      <section className="mx-auto max-w-4xl px-6 pt-16 md:pt-20">
        <ol className="relative space-y-8 border-l border-rule pl-8 md:pl-12">
          {experiences.map((e) => (
            <li key={e.title} className="relative">
              <span
                className={`absolute -left-[37px] top-7 h-3 w-3 rounded-full md:-left-[53px] ${
                  e.current ? "bg-primary ring-4 ring-primary-soft" : "border border-rule bg-background"
                }`}
              />
              <div className="card-lift rounded-xl border border-border bg-card p-7">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <p className="font-mono text-xs text-muted-foreground">{e.period}</p>
                  {e.current && (
                    <span className="rounded-full bg-primary-soft px-3 py-1 text-xs font-medium text-accent-foreground">
                      Saat ini
                    </span>
                  )}
                </div>
                <h2 className="mt-3 font-display text-3xl text-foreground">{e.title}</h2>
                <p className="mt-1 text-primary">
                  {e.org} <span className="text-sm text-muted-foreground">· {e.kind}</span>
                </p>
                <ul className="mt-5 space-y-2.5">
                  {e.points.map((p) => (
                    <li key={p} className="flex gap-3 leading-relaxed text-foreground/80">
                      <span className="mt-3 h-px w-4 shrink-0 bg-brass" />
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <ContactCta />
    </>
  );
}
