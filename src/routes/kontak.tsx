import { createFileRoute } from "@tanstack/react-router";
import { Briefcase, Linkedin, MapPin } from "lucide-react";

import { PageHeader } from "@/components/portfolio/PageHeader";
import { Button } from "@/components/ui/button";
import { profile } from "@/data/profile";
import { pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/kontak")({
  head: () => ({
    meta: pageMeta(
      "Kontak — Moh. Denny Setiawan",
      "Hubungi Moh. Denny Setiawan, Staff IT RSUD Nganjuk, untuk diskusi, kolaborasi, atau peluang kerja.",
    ),
  }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <>
      <PageHeader eyebrow="Kontak" title="Mari terhubung.">
        Terbuka untuk diskusi seputar IT rumah sakit, kolaborasi, maupun peluang baru.
      </PageHeader>

      <section className="mx-auto grid max-w-6xl gap-6 px-6 pt-16 md:grid-cols-[1.3fr_1fr] md:pt-20">
        <div className="relative overflow-hidden rounded-2xl bg-primary p-10 text-primary-foreground md:p-12">
          <div className="pointer-events-none absolute -bottom-24 -right-24 h-80 w-80 rounded-full border border-primary-foreground/20" />
          <Linkedin className="h-10 w-10" />
          <h2 className="mt-8 font-display text-4xl leading-tight">Kirim pesan lewat LinkedIn</h2>
          <p className="mt-3 max-w-md text-primary-foreground/80">
            Cara tercepat untuk menghubungi saya adalah melalui pesan LinkedIn.
          </p>
          <Button asChild size="lg" variant="secondary" className="mt-8">
            <a href={profile.linkedin} target="_blank" rel="noreferrer">
              <Linkedin /> Buka profil LinkedIn
            </a>
          </Button>
        </div>
        <div className="space-y-4">
          <div className="rounded-xl border border-border bg-card p-6">
            <p className="eyebrow flex items-center gap-1.5"><Briefcase className="h-3.5 w-3.5" /> Tempat kerja</p>
            <p className="mt-2 text-lg font-semibold text-foreground">{profile.workplace}</p>
            <p className="text-sm text-muted-foreground">{profile.position}</p>
          </div>
          <div className="rounded-xl border border-border bg-card p-6">
            <p className="eyebrow flex items-center gap-1.5"><MapPin className="h-3.5 w-3.5" /> Lokasi</p>
            <p className="mt-2 text-lg font-semibold text-foreground">{profile.location}</p>
          </div>
        </div>
      </section>
    </>
  );
}
