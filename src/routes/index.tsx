import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, Award, HeartPulse, Linkedin, MonitorCog, Network, ShieldCheck } from "lucide-react";

import heroImg from "@/assets/hero-hospital-it.jpg";
import { ContactCta } from "@/components/portfolio/ContactCta";
import { Button } from "@/components/ui/button";
import { highlights, profile, skillGroups, softSkills, topSkills, values } from "@/data/profile";
import { pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: pageMeta(
      "Moh. Denny Setiawan — IT Technical Support & IT Consultant",
      "Portofolio Moh. Denny Setiawan, IT Technical Support & IT Consultant — IT Staff RSUD Nganjuk sejak 2023.",
    ),
  }),
  component: Index,
});

const focus = [
  { icon: MonitorCog, title: "IT Technical Support", text: "Dukungan perangkat keras dan pengguna, termasuk bantuan jarak jauh lewat AnyDesk." },
  { icon: Network, title: "Infrastruktur & Data", text: "Jaringan komputer dan penyimpanan data Synology yang andal." },
  { icon: HeartPulse, title: "Healthcare IT", text: "Mendukung layanan RSUD Nganjuk dan proses akreditasi rumah sakit." },
  { icon: ShieldCheck, title: "IT Consulting", text: "Membantu memilih dan menerapkan solusi teknologi yang tepat guna." },
];

function Index() {
  const allSkills = [...new Set([...topSkills, ...skillGroups.flatMap((g) => g.items), ...softSkills])];
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-hero">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 pb-24 pt-14 md:grid-cols-[1.1fr_1fr] md:pb-32 md:pt-20">
          <div>
            <p className="eyebrow animate-rise flex items-center gap-2">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
              </span>
              {profile.position} · {profile.workplace}
            </p>
            <h1 className="animate-rise mt-5 font-display text-5xl leading-[1.02] tracking-tight text-foreground text-neon md:text-7xl [animation-delay:80ms]">
              {profile.name}
            </h1>
            <p className="animate-rise mt-4 text-gradient font-display text-2xl font-semibold leading-snug md:text-3xl [animation-delay:140ms]">
              {profile.role}
            </p>
            <p className="animate-rise mt-5 max-w-lg leading-relaxed text-muted-foreground [animation-delay:200ms]">
              {profile.intro}
            </p>
            <div className="animate-rise mt-8 flex flex-wrap gap-3 [animation-delay:260ms]">
              <Button asChild size="lg">
                <Link to="/pengalaman">
                  Lihat pengalaman <ArrowRight />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <a href={profile.linkedin} target="_blank" rel="noreferrer">
                  <Linkedin /> Profil LinkedIn
                </a>
              </Button>
            </div>
          </div>

          <div className="animate-rise relative [animation-delay:200ms]">
            <div className="cyber-cut overflow-hidden border border-primary shadow-lift">
              <img
                src={heroImg}
                alt="Ruang kerja tim IT rumah sakit dengan layar pemantauan jaringan"
                className="aspect-[4/3] w-full object-cover"
                width={1536}
                height={1024}
              />
            </div>
            <div className="absolute -bottom-6 -left-4 flex items-center gap-3 rounded-xl border border-border bg-card px-4 py-3 shadow-paper md:-left-8">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary-soft text-accent-foreground">
                <Award className="h-5 w-5" />
              </span>
              <div>
                <p className="text-sm font-semibold text-foreground">{profile.workplace}</p>
                <p className="text-xs text-muted-foreground">IT Staff sejak Juni 2023</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="mx-auto max-w-6xl px-6">
        <div className="-mt-8 grid grid-cols-2 overflow-hidden rounded-2xl border border-border bg-card shadow-paper md:grid-cols-4">
          {profile.stats.map((s, i) => (
            <div
              key={s.label}
              className={`p-6 md:p-8 ${i % 2 === 1 ? "border-l border-border" : ""} ${i >= 2 ? "border-t border-border md:border-t-0" : ""} ${i === 2 ? "md:border-l" : ""}`}
            >
              <p className="text-gradient font-display text-4xl font-semibold md:text-5xl">{s.value}</p>
              <p className="mt-1 text-sm text-muted-foreground">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Skills marquee */}
      <div className="mt-16 overflow-hidden border-y border-border bg-card py-4">
        <div className="animate-marquee flex w-max gap-10">
          {[...allSkills, ...allSkills].map((s, i) => (
            <span key={i} className="flex items-center gap-10 whitespace-nowrap font-mono text-lg uppercase tracking-wider text-muted-foreground">
              {s}
              <span className="h-1.5 w-1.5 rotate-45 bg-neon-pink" />
            </span>
          ))}
        </div>
      </div>

      {/* Focus */}
      <section className="mx-auto max-w-6xl px-6 pt-24">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow">Fokus kerja</p>
            <h2 className="mt-3 max-w-xl font-display text-4xl leading-tight text-foreground md:text-5xl">
              Apa yang saya kerjakan
            </h2>
          </div>
          <Link to="/keahlian" className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline">
            Semua keahlian <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {focus.map((f) => (
            <div key={f.title} className="card-lift rounded-xl border border-border bg-card p-6">
              <f.icon className="h-6 w-6 text-primary" />
              <h3 className="mt-5 text-lg font-semibold text-foreground">{f.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{f.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Values band */}
      <section className="mx-auto mt-24 max-w-6xl px-6">
        <div className="rounded-2xl bg-ink-glow px-8 py-12 text-ink-foreground md:px-12 md:py-14">
          <p className="eyebrow text-ink-muted">Nilai yang saya pegang</p>
          <div className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v, i) => (
              <div key={v.title}>
                <p className="font-mono text-xs text-brass">0{i + 1}</p>
                <h3 className="mt-2 font-display text-2xl">{v.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Highlights preview */}
      <section className="mx-auto max-w-6xl px-6 pt-24">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow">Sorotan terbaru</p>
            <h2 className="mt-3 font-display text-4xl leading-tight text-foreground md:text-5xl">Dari LinkedIn</h2>
          </div>
          <Link to="/sorotan" className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline">
            Semua sorotan <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {highlights.map((h) => (
            <a
              key={h.title}
              href={h.url}
              target="_blank"
              rel="noreferrer"
              className="card-lift group rounded-xl border border-border bg-card p-7"
            >
              <div className="flex items-center justify-between">
                <span className="rounded-full bg-primary-soft px-3 py-1 text-xs font-medium text-accent-foreground">
                  {h.tag}
                </span>
                <ArrowUpRight className="h-5 w-5 text-muted-foreground group-hover:text-primary" />
              </div>
              <h3 className="mt-5 font-display text-2xl leading-snug text-foreground">{h.title}</h3>
              <p className="mt-3 font-mono text-xs text-muted-foreground">{h.date}</p>
            </a>
          ))}
        </div>
      </section>

      <ContactCta />
    </>
  );
}
