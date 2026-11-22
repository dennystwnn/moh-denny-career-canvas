import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";

import teamImg from "@/assets/teamwork-hospital.jpg";
import { ContactCta } from "@/components/portfolio/ContactCta";
import { PageHeader } from "@/components/portfolio/PageHeader";
import { highlights } from "@/data/profile";
import { pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/sorotan")({
  head: () => ({
    meta: pageMeta(
      "Sorotan — Moh. Denny Setiawan",
      "Momen penting Moh. Denny Setiawan: akreditasi RSUD Nganjuk dan sertifikat Software Testing dari Great Learning Academy.",
    ),
  }),
  component: HighlightsPage,
});

function HighlightsPage() {
  return (
    <>
      <PageHeader eyebrow="Sorotan" title="Momen yang saya banggakan">
        Cerita singkat dari aktivitas saya di LinkedIn.
      </PageHeader>

      <section className="mx-auto max-w-6xl space-y-8 px-6 pt-16 md:pt-20">
        {highlights.map((h, i) => (
          <article
            key={h.title}
            className="grid overflow-hidden rounded-2xl border border-border bg-card shadow-paper md:grid-cols-[1fr_1.2fr]"
          >
            {i === 0 ? (
              <img
                src={teamImg}
                alt="Tim IT berkolaborasi dengan tenaga medis selama persiapan akreditasi"
                className="h-full min-h-64 w-full object-cover"
                width={1536}
                height={1024}
                loading="lazy"
              />
            ) : (
              <div className="flex min-h-64 flex-col justify-between bg-ink p-8 text-ink-foreground">
                <p className="eyebrow text-ink-muted">Sertifikat</p>
                <p className="font-display text-4xl leading-tight">Software Testing Tutorial</p>
                <p className="text-sm text-brass">Great Learning Academy</p>
              </div>
            )}
            <div className="flex flex-col p-8 md:p-10">
              <div className="flex items-center gap-3">
                <span className="rounded-full bg-primary-soft px-3 py-1 text-xs font-medium text-accent-foreground">
                  {h.tag}
                </span>
                <span className="font-mono text-xs text-muted-foreground">{h.date}</span>
              </div>
              <h2 className="mt-5 font-display text-3xl leading-snug text-foreground">{h.title}</h2>
              <p className="mt-4 leading-relaxed text-foreground/80">{h.text}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {h.tags.map((t) => (
                  <span key={t} className="font-mono text-xs text-primary">
                    {t}
                  </span>
                ))}
              </div>
              <a
                href={h.url}
                target="_blank"
                rel="noreferrer"
                className="mt-auto inline-flex items-center gap-1.5 pt-8 text-sm font-medium text-primary hover:underline"
              >
                Lihat postingan di LinkedIn <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </article>
        ))}
      </section>

      <ContactCta title="Punya cerita atau proyek untuk dibagikan?" />
    </>
  );
}
