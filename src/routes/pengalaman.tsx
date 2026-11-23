import { createFileRoute } from "@tanstack/react-router";
import { GraduationCap, MapPin } from "lucide-react";

import { ContactCta } from "@/components/portfolio/ContactCta";
import { PageHeader } from "@/components/portfolio/PageHeader";
import { education, experiences } from "@/data/profile";
import { pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/pengalaman")({
  head: () => ({
    meta: pageMeta(
      "Pengalaman — Moh. Denny Setiawan",
      "Pengalaman Moh. Denny Setiawan: 3,5 tahun sebagai IT Staff RSUD Nganjuk, Web Developer magang di PN Kediri, dan pendidikan S1 Teknik Informatika.",
    ),
  }),
  component: ExperiencePage,
});

function ExperiencePage() {
  return (
    <>
      <PageHeader eyebrow="Pengalaman" title="Perjalanan kerja & pendidikan">
        Lebih dari tiga tahun menjaga teknologi di rumah sakit, berawal dari pemrograman web.
      </PageHeader>

      <section className="mx-auto max-w-4xl px-6 pt-16 md:pt-20">
        <ol className="relative space-y-8 border-l border-rule pl-8 md:pl-12">
          {experiences.map((e) => (
            <li key={e.org} className="relative">
              <span
                className={`absolute -left-[37px] top-8 h-3 w-3 rounded-full md:-left-[53px] ${
                  e.current ? "bg-primary ring-4 ring-primary-soft" : "border border-rule bg-background"
                }`}
              />
              <div className="card-lift rounded-xl border border-border bg-card p-7 md:p-8">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <p className="font-mono text-xs text-muted-foreground">{e.duration}</p>
                  {e.current && (
                    <span className="rounded-full bg-primary-soft px-3 py-1 text-xs font-medium text-accent-foreground">
                      Saat ini
                    </span>
                  )}
                </div>
                <h2 className="mt-3 font-display text-3xl text-foreground">{e.org}</h2>
                <p className="mt-1 flex items-center gap-1.5 text-sm text-muted-foreground">
                  <MapPin className="h-3.5 w-3.5 text-brass" /> {e.place} · {e.kind}
                </p>

                {e.employers && (
                  <p className="mt-3 text-sm text-foreground/75">
                    <span className="text-muted-foreground">Melalui: </span>
                    {e.employers.join(" · ")}
                  </p>
                )}

                <ul className="mt-6 divide-y divide-border rounded-lg border border-border">
                  {e.roles.map((r) => (
                    <li key={r.period} className="flex flex-wrap items-baseline justify-between gap-2 px-4 py-3">
                      <span className="font-semibold text-primary">{r.title}</span>
                      <span className="font-mono text-xs text-muted-foreground">
                        {r.period} · {r.length}
                      </span>
                    </li>
                  ))}
                </ul>

                <ul className="mt-6 space-y-2.5">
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

      <section className="mx-auto max-w-4xl px-6 pt-20">
        <p className="eyebrow">Pendidikan</p>
        {education.map((ed) => (
          <div
            key={ed.school}
            className="mt-5 flex flex-col gap-5 rounded-2xl bg-ink-glow p-8 text-ink-foreground sm:flex-row sm:items-center md:p-10"
          >
            <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-ink-line text-brass">
              <GraduationCap className="h-6 w-6" />
            </span>
            <div className="flex-1">
              <h2 className="font-display text-3xl">{ed.school}</h2>
              <p className="mt-1 text-ink-muted">{ed.degree}</p>
              <p className="mt-1 font-mono text-xs text-ink-muted">IPK {ed.gpa}</p>
            </div>
            <p className="font-mono text-xs text-brass">{ed.period}</p>
          </div>
        ))}
      </section>

      <ContactCta />
    </>
  );
}
