import { createFileRoute } from "@tanstack/react-router";
import { Briefcase, Linkedin, Mail, MapPin, MessageCircle } from "lucide-react";

import { PageHeader } from "@/components/portfolio/PageHeader";
import { Button } from "@/components/ui/button";
import { profile } from "@/data/profile";
import { pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/kontak")({
  head: () => ({
    meta: pageMeta(
      "Kontak — Moh. Denny Setiawan",
      "Hubungi Moh. Denny Setiawan, IT Technical Support & IT Consultant, lewat email, WhatsApp, atau LinkedIn.",
    ),
  }),
  component: ContactPage,
});

function ContactPage() {
  const channels = [
    { icon: Mail, label: "Email", value: profile.email, href: `mailto:${profile.email}` },
    { icon: MessageCircle, label: "WhatsApp", value: profile.phone, href: profile.whatsapp },
    { icon: Linkedin, label: "LinkedIn", value: "in/moh-dennysetiawan", href: profile.linkedin },
  ];
  return (
    <>
      <PageHeader eyebrow="Kontak" title="Mari terhubung.">
        Terbuka untuk diskusi seputar IT support, konsultasi IT, kolaborasi, maupun peluang baru.
      </PageHeader>

      <section className="mx-auto grid max-w-6xl gap-6 px-6 pt-16 md:grid-cols-[1.3fr_1fr] md:pt-20">
        <div className="relative overflow-hidden rounded-2xl bg-gradient-primary p-10 shadow-glow text-primary-foreground md:p-12">
          <div className="pointer-events-none absolute -bottom-24 -right-24 h-80 w-80 rounded-full border border-primary-foreground/20" />
          <Mail className="h-10 w-10" />
          <h2 className="mt-8 font-display text-4xl leading-tight">Kirim email kepada saya</h2>
          <p className="mt-3 max-w-md break-all text-primary-foreground/80">{profile.email}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="lg" variant="secondary">
              <a href={`mailto:${profile.email}`}>
                <Mail /> Tulis email
              </a>
            </Button>
            <Button asChild size="lg" variant="secondary">
              <a href={profile.whatsapp} target="_blank" rel="noreferrer">
                <MessageCircle /> Chat WhatsApp
              </a>
            </Button>
          </div>
        </div>
        <div className="space-y-4">
          {channels.map((c) => (
            <a
              key={c.label}
              href={c.href}
              target={c.href.startsWith("http") ? "_blank" : undefined}
              rel="noreferrer"
              className="card-lift flex items-center gap-4 rounded-xl border border-border bg-card p-5"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary-soft text-accent-foreground">
                <c.icon className="h-5 w-5" />
              </span>
              <div className="min-w-0">
                <p className="eyebrow">{c.label}</p>
                <p className="mt-1 truncate font-medium text-foreground">{c.value}</p>
              </div>
            </a>
          ))}
          <div className="grid grid-cols-2 gap-4">
            <div className="rounded-xl border border-border bg-card p-5">
              <p className="eyebrow flex items-center gap-1.5"><Briefcase className="h-3.5 w-3.5" /> Kerja</p>
              <p className="mt-2 font-semibold text-foreground">{profile.workplace}</p>
            </div>
            <div className="rounded-xl border border-border bg-card p-5">
              <p className="eyebrow flex items-center gap-1.5"><MapPin className="h-3.5 w-3.5" /> Domisili</p>
              <p className="mt-2 font-semibold text-foreground">{profile.location}</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
