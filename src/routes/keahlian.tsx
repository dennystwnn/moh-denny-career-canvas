import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, Award, Code2, Lightbulb, MonitorCog, Server, Star } from "lucide-react";

import { ContactCta } from "@/components/portfolio/ContactCta";
import { PageHeader } from "@/components/portfolio/PageHeader";
import { certifications, languages, skillGroups, softSkills, topSkills } from "@/data/profile";
import { pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/keahlian")({
  head: () => ({
    meta: pageMeta(
      "Keahlian — Moh. Denny Setiawan",
      "Keahlian Moh. Denny Setiawan: AnyDesk, Synology, IT hardware support, jaringan, dasar AWS Cloud & AI, serta kemampuan 4 bahasa.",
    ),
  }),
  component: SkillsPage,
});

const icons = [MonitorCog, Server, Code2, Lightbulb];

function SkillsPage() {
  return (
    <>
      <PageHeader eyebrow="Keahlian" title="Bekal untuk menjaga layanan tetap berjalan">
        Keahlian teknis, sertifikasi, dan bahasa yang saya bawa ke setiap pekerjaan.
      </PageHeader>

      <section className="mx-auto max-w-6xl px-6 pt-16 md:pt-20">
        <p className="eyebrow flex items-center gap-1.5"><Star className="h-3.5 w-3.5 text-brass" /> Keahlian teratas</p>
        <div className="mt-5 grid gap-4 sm:grid-cols-3">
          {topSkills.map((s, i) => (
            <div key={s} className="rounded-xl bg-primary p-6 text-primary-foreground">
              <p className="font-mono text-xs text-primary-foreground/60">0{i + 1}</p>
              <p className="mt-3 font-display text-3xl">{s}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 pt-16">
        <div className="grid gap-5 md:grid-cols-2">
          {skillGroups.map((g, i) => {
            const Icon = icons[i % icons.length] ?? MonitorCog;
            return (
              <div key={g.title} className="card-lift rounded-xl border border-border bg-card p-7">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary-soft text-accent-foreground">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h2 className="font-display text-2xl text-foreground">{g.title}</h2>
                </div>
                <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
                  {g.items.map((s) => (
                    <li key={s} className="flex items-center gap-2.5 text-sm text-foreground/85">
                      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-brass" />
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 pt-20">
        <p className="eyebrow">Sertifikasi</p>
        <div className="mt-5 grid gap-4 md:grid-cols-2">
          {certifications.map((c) => {
            const body = (
              <>
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-ink text-brass">
                  <Award className="h-5 w-5" />
                </span>
                <div className="flex-1">
                  <h3 className="font-semibold leading-snug text-foreground">{c.title}</h3>
                  <p className="mt-0.5 text-sm text-muted-foreground">{c.issuer}</p>
                </div>
                {c.url && <ArrowUpRight className="h-5 w-5 text-muted-foreground group-hover:text-primary" />}
              </>
            );
            return c.url ? (
              <a
                key={c.title}
                href={c.url}
                target="_blank"
                rel="noreferrer"
                className="card-lift group flex items-center gap-4 rounded-xl border border-border bg-card p-5"
              >
                {body}
              </a>
            ) : (
              <div key={c.title} className="card-lift flex items-center gap-4 rounded-xl border border-border bg-card p-5">
                {body}
              </div>
            );
          })}
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-12 px-6 pt-20 md:grid-cols-2">
        <div>
          <p className="eyebrow">Bahasa</p>
          <ul className="mt-5 space-y-4">
            {languages.map((l) => (
              <li key={l.name} className="rounded-xl border border-border bg-card p-5">
                <div className="flex items-baseline justify-between">
                  <span className="font-display text-xl text-foreground">{l.name}</span>
                  <span className="text-sm text-muted-foreground">{l.level}</span>
                </div>
                <div className="mt-3 flex gap-1.5" aria-label={`${l.score} dari 5`}>
                  {[1, 2, 3, 4, 5].map((n) => (
                    <span key={n} className={`h-1.5 flex-1 rounded-full ${n <= l.score ? "bg-primary" : "bg-muted"}`} />
                  ))}
                </div>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="eyebrow">Keterampilan non-teknis</p>
          <div className="mt-5 flex flex-wrap gap-3">
            {softSkills.map((s) => (
              <span key={s} className="rounded-full border border-rule bg-card px-5 py-2.5 font-display text-lg text-foreground">
                {s}
              </span>
            ))}
          </div>
        </div>
      </section>

      <ContactCta />
    </>
  );
}
