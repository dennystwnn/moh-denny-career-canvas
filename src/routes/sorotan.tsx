import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, FileText } from "lucide-react";

import soloImg from "@/assets/solo-anime.jpg.asset.json";
import { ContactCta } from "@/components/portfolio/ContactCta";
import { DocumentCard } from "@/components/portfolio/DocumentCard";
import { PageHeader } from "@/components/portfolio/PageHeader";
import { highlights, publications } from "@/data/profile";
import { pageMeta } from "@/lib/seo";
import { assetUrl } from "@/lib/assets";

export const Route = createFileRoute("/sorotan")({
  head: () => ({
    meta: [...pageMeta(
      "Sorotan — Moh. Denny Setiawan",
      "Momen penting Moh. Denny Setiawan: akreditasi RSUD Nganjuk, sertifikat Software Testing, dan publikasi tentang absensi QR Code pada SIAKAD.",
    ),
      { property: "og:image", content: assetUrl(soloImg) },
      { name: "twitter:image", content: assetUrl(soloImg) },
    ],
  }),
  component: HighlightsPage,
});

function HighlightsPage() {
  return (
    <>
      <PageHeader eyebrow="Sorotan" title="Momen yang saya banggakan">
        Cerita dari aktivitas LinkedIn saya, beserta karya tulis yang pernah saya terbitkan.
      </PageHeader>

      <section className="mx-auto max-w-6xl space-y-8 px-6 pt-16 md:pt-20">
        {highlights.map((h, i) => (
          <article
            key={h.title}
            className="grid overflow-hidden glass rounded-2xl border border-border md:grid-cols-[1fr_1.2fr]"
          >
            {i === 0 ? (
              <img
                src={assetUrl(soloImg)}
                alt="Ilustrasi anime Denny bekerja sendiri di ruang IT rumah sakit saat senja"
                className="h-full min-h-64 w-full object-cover"
                width={1200}
                height={800}
                loading="lazy"
              />
            ) : (
              <div className="flex min-h-64 flex-col justify-between bg-ink-glow p-8 text-ink-foreground">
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

      <section className="mx-auto max-w-6xl px-6 pt-20">
        <p className="eyebrow">Publikasi</p>
        {publications.map((p) => (
          <DocumentCard key={p.title} url={p.url} className="mt-5 flex-col rounded-2xl p-8 shadow-paper md:p-10">
            <div className="flex flex-col gap-6 md:flex-row">
              <span className="icon-3d h-14 w-14 shrink-0">
                <FileText className="h-6 w-6" />
              </span>
              <div>
                <h2 className="font-display text-3xl leading-snug text-foreground">{p.title}</h2>
                <p className="mt-3 leading-relaxed text-muted-foreground">{p.summary}</p>
              </div>
            </div>
          </DocumentCard>
        ))}
      </section>

      <ContactCta title="Punya cerita atau proyek untuk dibagikan?" />
    </>
  );
}
