import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, Award, HeartPulse, MonitorCog, Network, ShieldCheck } from "lucide-react";

import { ContactCta } from "@/components/portfolio/ContactCta";
import { PageHeader } from "@/components/portfolio/PageHeader";
import { certifications, skillGroups, softSkills } from "@/data/profile";
import { pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/keahlian")({
  head: () => ({
    meta: pageMeta(
      "Keahlian — Moh. Denny Setiawan",
      "Keahlian Moh. Denny Setiawan: IT support, infrastruktur jaringan, healthcare IT, software testing, dan sertifikasinya.",
    ),
  }),
  component: SkillsPage,
});

const icons = [MonitorCog, Network, HeartPulse, ShieldCheck];

function SkillsPage() {
  return (
    <>
      <PageHeader eyebrow="Keahlian" title="Bekal untuk menjaga layanan tetap berjalan">
        Gabungan keterampilan teknis dan kerja sama tim yang dibutuhkan IT di lingkungan rumah sakit.
      </PageHeader>

      <section className="mx-auto max-w-6xl px-6 pt-16 md:pt-20">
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
        <p className="eyebrow">Keterampilan non-teknis</p>
        <div className="mt-5 flex flex-wrap gap-3">
          {softSkills.map((s) => (
            <span key={s} className="rounded-full border border-rule bg-card px-5 py-2.5 font-display text-lg text-foreground">
              {s}
            </span>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 pt-20">
        <p className="eyebrow">Sertifikasi</p>
        <div className="mt-5 grid gap-5 md:grid-cols-2">
          {certifications.map((c) => (
            <a
              key={c.title}
              href={c.url}
              target="_blank"
              rel="noreferrer"
              className="card-lift group flex items-center gap-5 rounded-xl border border-border bg-card p-6"
            >
              <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-ink text-brass">
                <Award className="h-6 w-6" />
              </span>
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-foreground">{c.title}</h3>
                <p className="text-sm text-muted-foreground">
                  {c.issuer} · {c.year}
                </p>
              </div>
              <ArrowUpRight className="h-5 w-5 text-muted-foreground group-hover:text-primary" />
            </a>
          ))}
        </div>
      </section>

      <ContactCta />
    </>
  );
}
