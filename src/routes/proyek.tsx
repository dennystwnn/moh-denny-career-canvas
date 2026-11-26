import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, Code2, FolderGit2 } from "lucide-react";

import { ContactCta } from "@/components/portfolio/ContactCta";
import { PageHeader } from "@/components/portfolio/PageHeader";
import { projects } from "@/data/profile";
import { pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/proyek")({
  head: () => ({
    meta: pageMeta(
      "Proyek — Moh. Denny Setiawan",
      "Proyek web dan aplikasi buatan Moh. Denny Setiawan, dari aplikasi antrian hingga absensi QR Code.",
    ),
  }),
  component: ProjectsPage,
});

function ProjectsPage() {
  return (
    <>
      <PageHeader eyebrow="Proyek" title="Web & aplikasi yang saya bangun">
        Karya yang pernah saya rancang dan kembangkan.
      </PageHeader>
      <section className="mx-auto grid max-w-6xl gap-5 px-6 pt-16 md:grid-cols-2 md:pt-20">
        {projects.map((p) => (
          <article key={p.title} className="card-lift glass flex flex-col rounded-xl border border-border p-7">
            <div className="flex items-center justify-between">
              <span className="icon-3d h-12 w-12"><FolderGit2 className="h-5 w-5" /></span>
              <span className="font-mono text-xs text-muted-foreground">{p.type} · {p.year}</span>
            </div>
            <h2 className="mt-5 font-display text-2xl leading-snug text-foreground">{p.title}</h2>
            <p className="mt-3 leading-relaxed text-muted-foreground">{p.summary}</p>
            <div className="mt-5 flex flex-wrap gap-2">
              {p.tech.map((t) => (
                <span key={t} className="rounded-full bg-primary-soft px-3 py-1 text-xs text-accent-foreground">{t}</span>
              ))}
            </div>
            <div className="mt-auto flex flex-wrap gap-5 pt-6 text-sm font-medium">
              {p.url ? (
                <a href={p.url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-primary hover:underline">
                  Lihat proyek <ArrowUpRight className="h-4 w-4" />
                </a>
              ) : (
                <span className="text-xs text-muted-foreground">Tautan demo segera hadir</span>
              )}
              {p.repo && (
                <a href={p.repo} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-primary hover:underline">
                  <Code2 className="h-4 w-4" /> Kode
                </a>
              )}
            </div>
          </article>
        ))}
      </section>
      <ContactCta title="Punya ide proyek untuk dikerjakan bersama?" />
    </>
  );
}
