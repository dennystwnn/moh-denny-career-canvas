import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, BookOpen, GraduationCap, Linkedin, MapPin, ShieldCheck } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Section } from "@/components/portfolio/Section";
import { education, experiences, profile, publications, skillGroups } from "@/data/profile";

const title = "Moh. Denny Setiawan — IT Security Specialist";
const description =
  "Portofolio Moh. Denny Setiawan, IT Security di PT Sarana Pactindo. Fokus pada jaringan komputer, keamanan siber, dan administrasi Linux.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "profile" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
    ],
  }),
  component: Index,
});

const nav = [
  { id: "tentang", label: "Tentang" },
  { id: "pengalaman", label: "Pengalaman" },
  { id: "keahlian", label: "Keahlian" },
  { id: "publikasi", label: "Publikasi" },
  { id: "pendidikan", label: "Pendidikan" },
  { id: "kontak", label: "Kontak" },
];

function initials(name: string) {
  return name
    .replace(/\./g, "")
    .split(" ")
    .filter(Boolean)
    .slice(1, 3)
    .map((p) => p[0])
    .join("");
}

function Index() {
  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-20 border-b border-border bg-background/85 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-6">
          <a href="#top" className="font-display text-lg font-medium text-foreground">
            Denny Setiawan
          </a>
          <nav className="hidden gap-6 md:flex">
            {nav.map((n) => (
              <a
                key={n.id}
                href={`#${n.id}`}
                className="text-sm text-muted-foreground transition-colors hover:text-primary"
              >
                {n.label}
              </a>
            ))}
          </nav>
          <Button asChild size="sm">
            <a href={profile.linkedin} target="_blank" rel="noreferrer">
              <Linkedin /> LinkedIn
            </a>
          </Button>
        </div>
      </header>

      <main id="top" className="mx-auto max-w-5xl px-6">
        {/* Intro */}
        <section className="grid gap-10 py-16 md:grid-cols-[1fr_auto] md:items-end md:py-24">
          <div className="animate-rise">
            <p className="eyebrow flex items-center gap-2">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-primary" />
              Tersedia untuk peluang baru
            </p>
            <h1 className="mt-5 font-display text-5xl font-normal leading-[1.05] tracking-tight text-foreground md:text-7xl">
              {profile.name}
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted-foreground">
              <span className="font-medium text-foreground">{profile.role}</span> di{" "}
              {profile.company}. Menjaga sistem dan jaringan tetap aman, dengan fokus pada
              keamanan siber dan infrastruktur jaringan.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-muted-foreground">
              <span className="flex items-center gap-1.5">
                <MapPin className="h-4 w-4 text-brass" /> {profile.location}
              </span>
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-brass" /> Cybersecurity · Network
              </span>
            </div>
          </div>
          <div
            className="animate-rise hidden h-36 w-36 items-center md:flex justify-center rounded-full border border-rule bg-card font-display text-5xl text-primary shadow-paper md:h-44 md:w-44"
            style={{ animationDelay: "120ms" }}
            aria-hidden
          >
            {initials(profile.name)}
          </div>
        </section>

        <div className="grid grid-cols-3 border-y border-rule">
          {profile.stats.map((s, i) => (
            <div
              key={s.label}
              className={`py-6 ${i > 0 ? "border-l border-rule pl-4 md:pl-8" : ""}`}
            >
              <p className="font-display text-3xl text-foreground md:text-4xl">{s.value}</p>
              <p className="mt-1 text-xs text-muted-foreground md:text-sm">{s.label}</p>
            </div>
          ))}
        </div>

        <Section id="tentang" index="01" title="Tentang">
          <p className="max-w-2xl text-lg leading-relaxed text-foreground/85">{profile.summary}</p>
        </Section>

        <Section id="pengalaman" index="02" title="Pengalaman">
          <ol className="space-y-10">
            {experiences.map((e) => (
              <li key={e.title} className="relative border-l border-rule pl-6">
                <span
                  className={`absolute -left-[5px] top-2 h-2.5 w-2.5 rounded-full ${
                    e.current ? "bg-primary" : "border border-rule bg-background"
                  }`}
                />
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <h3 className="text-lg font-semibold text-foreground">{e.title}</h3>
                  <p className="font-mono text-xs text-muted-foreground">{e.period}</p>
                </div>
                <p className="mt-1 text-sm text-primary">
                  {e.org} <span className="text-muted-foreground">· {e.place} · {e.kind}</span>
                </p>
                <ul className="mt-3 space-y-1.5">
                  {e.points.map((p) => (
                    <li key={p} className="flex gap-3 text-sm leading-relaxed text-foreground/80">
                      <span className="mt-2 h-px w-3 shrink-0 bg-brass" />
                      {p}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </Section>

        <Section id="keahlian" index="03" title="Keahlian">
          <div className="grid gap-px overflow-hidden rounded-lg border border-border bg-border sm:grid-cols-2">
            {skillGroups.map((g) => (
              <div key={g.title} className="bg-card p-6">
                <p className="eyebrow">{g.title}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {g.items.map((s) => (
                    <span
                      key={s}
                      className="rounded-full bg-primary-soft px-3 py-1 text-sm text-accent-foreground"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Section>

        <Section id="publikasi" index="04" title="Publikasi">
          {publications.map((p) => (
            <a
              key={p.title}
              href={p.url}
              target="_blank"
              rel="noreferrer"
              className="group flex gap-5 rounded-lg border border-border bg-card p-6 shadow-paper transition-colors hover:border-primary"
            >
              <BookOpen className="mt-1 h-5 w-5 shrink-0 text-brass" />
              <div className="flex-1">
                <h3 className="font-display text-xl leading-snug text-foreground group-hover:text-primary">
                  {p.title}
                </h3>
                <p className="mt-2 text-sm text-muted-foreground">{p.authors}</p>
                <p className="mt-1 font-mono text-xs text-muted-foreground">
                  {p.venue} · {p.year}
                </p>
              </div>
              <ArrowUpRight className="h-5 w-5 shrink-0 text-muted-foreground group-hover:text-primary" />
            </a>
          ))}
        </Section>

        <Section id="pendidikan" index="05" title="Pendidikan">
          {education.map((ed) => (
            <div key={ed.school} className="flex gap-5">
              <GraduationCap className="mt-1 h-5 w-5 shrink-0 text-brass" />
              <div>
                <h3 className="text-lg font-semibold text-foreground">{ed.school}</h3>
                <p className="text-sm text-primary">{ed.degree}</p>
                <p className="mt-1 text-sm text-muted-foreground">Peminatan: {ed.focus}</p>
              </div>
            </div>
          ))}
        </Section>

        <Section id="kontak" index="06" title="Kontak">
          <div className="rounded-lg border border-border bg-card p-8 shadow-paper md:p-10">
            <p className="font-display text-3xl leading-tight text-foreground md:text-4xl">
              Mari terhubung dan berdiskusi.
            </p>
            <p className="mt-3 max-w-lg text-muted-foreground">
              Terbuka untuk peluang kerja, kolaborasi, dan diskusi seputar keamanan siber serta
              jaringan.
            </p>
            <Button asChild size="lg" className="mt-6">
              <a href={profile.linkedin} target="_blank" rel="noreferrer">
                <Linkedin /> Hubungi via LinkedIn
              </a>
            </Button>
          </div>
        </Section>
      </main>

      <footer className="border-t border-border">
        <div className="mx-auto flex max-w-5xl flex-wrap justify-between gap-2 px-6 py-8 text-xs text-muted-foreground">
          <p>© {new Date().getFullYear()} {profile.name}</p>
          <p className="font-mono">{profile.location}</p>
        </div>
      </footer>
    </div>
  );
}
