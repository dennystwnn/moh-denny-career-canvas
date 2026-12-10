import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowDown,
  ArrowUpRight,
  Award,
  Briefcase,
  Cloud,
  Code2,
  Cpu,
  FileText,
  FolderGit2,
  GraduationCap,
  HardDrive,
  Headset,
  Languages,
  Linkedin,
  Mail,
  MapPin,
  MessageCircle,
  MonitorCog,
  Network,
  Sparkles,
} from "lucide-react";
import type { ReactNode } from "react";

import heroImg from "@/assets/hero-anime.jpg";
import teamImg from "@/assets/teamwork-anime.jpg";
import { DocumentCard } from "@/components/portfolio/DocumentCard";
import { Button } from "@/components/ui/button";
import {
  certifications,
  education,
  experiences,
  highlights,
  languages,
  profile,
  projects,
  publications,
  skillGroups,
  softSkills,
  topSkills,
  values,
} from "@/data/profile";
import { pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: pageMeta(
      "Moh. Denny Setiawan — IT Support & Teman Ngobrol Teknologi",
      "Satu halaman tentang Denny Setiawan: IT Staff RSUD Nganjuk, pengalaman, keahlian, sertifikasi, dan proyek web yang pernah dibuat.",
    ),
  }),
  component: Index,
});

const skillIcons = [Network, MonitorCog, HardDrive, Cpu, Headset, Cloud];

function SectionHeading({
  eyebrow,
  title,
  children,
  light = false,
}: {
  eyebrow: string;
  title: string;
  children?: ReactNode;
  light?: boolean;
}) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <p className={`eyebrow justify-center ${light ? "text-ink-muted" : ""}`}>({eyebrow})</p>
      <div className="mx-auto mt-5 flex w-32 items-center gap-2" aria-hidden="true">
        <span className="h-px flex-1 bg-rule" />
        <Sparkles className={`h-4 w-4 ${light ? "text-brass" : "text-primary"}`} />
        <span className="h-px flex-1 bg-rule" />
      </div>
      <h2 className={`mt-4 font-display text-4xl leading-tight md:text-6xl ${light ? "text-ink-foreground" : "text-foreground"}`}>
        {title}
      </h2>
      {children && (
        <p className={`mx-auto mt-5 max-w-xl leading-relaxed ${light ? "text-ink-muted" : "text-muted-foreground"}`}>
          {children}
        </p>
      )}
    </div>
  );
}

function Index() {
  const allSkills = [...new Set([...topSkills, ...skillGroups.flatMap((group) => group.items), ...softSkills])];

  return (
    <>
      {/* Main visual: one quiet twilight scene, like the reference site's opening. */}
      <section id="beranda" className="bg-hero scroll-mt-16 overflow-hidden">
        <div className="mx-auto grid min-h-[calc(100svh-4rem)] max-w-7xl items-center gap-10 px-6 py-14 md:grid-cols-[1.05fr_0.95fr] md:py-20">
          <div className="relative z-10">
            <p className="eyebrow animate-rise">(Halo, saya Denny!)</p>
            <h1 className="animate-rise mt-6 max-w-2xl font-display text-5xl leading-[1.05] tracking-tight text-foreground md:text-7xl lg:text-8xl [animation-delay:80ms]">
              {profile.name}
            </h1>
            <p className="animate-rise mt-6 font-script text-3xl text-primary md:text-4xl [animation-delay:140ms]">
              IT support, tanpa bahasa yang bikin pusing.
            </p>
            <p className="animate-rise mt-6 max-w-lg leading-relaxed text-muted-foreground [animation-delay:200ms]">
              Sehari-hari saya menjaga komputer, jaringan, dan sistem di {profile.workplace} supaya teman-teman bisa fokus melayani pasien.
            </p>
            <div className="animate-rise mt-9 flex flex-wrap gap-3 [animation-delay:260ms]">
              <Button asChild size="lg">
                <a href="#tentang">
                  Kenalan dulu <ArrowDown />
                </a>
              </Button>
              <Button asChild size="lg" variant="outline">
                <a href={profile.linkedin} target="_blank" rel="noreferrer">
                  <Linkedin /> LinkedIn
                </a>
              </Button>
            </div>
          </div>

          <div className="animate-rise relative [animation-delay:180ms]">
            <div className="overflow-hidden rounded-[2rem] border border-rule shadow-lift">
              <img
                src={heroImg}
                alt="Ilustrasi anime Denny menatap langit senja dari ruang IT rumah sakit"
                className="aspect-[4/5] w-full object-cover md:aspect-square"
                width={1100}
                height={1100}
              />
            </div>
            <div className="glass absolute -bottom-5 left-4 right-4 flex items-center justify-between gap-4 rounded-2xl border border-rule px-5 py-4 md:-left-8 md:right-auto">
              <div>
                <p className="font-display text-lg text-foreground">{profile.position}</p>
                <p className="text-sm text-muted-foreground">{profile.workplace} · sejak 2023</p>
              </div>
              <span className="icon-3d h-11 w-11 shrink-0">
                <Briefcase className="h-5 w-5" />
              </span>
            </div>
          </div>
        </div>
        <a
          href="#sorotan"
          className="mx-auto -mt-12 mb-8 flex w-fit flex-col items-center gap-2 font-mono text-xs uppercase tracking-[0.25em] text-muted-foreground"
        >
          Gulir pelan-pelan <ArrowDown className="h-4 w-4" />
        </a>
      </section>

      {/* News */}
      <section id="sorotan" className="scroll-mt-20 px-6 py-24 md:py-32">
        <div className="mx-auto max-w-5xl">
          <SectionHeading eyebrow="Kabar terbaru" title="Sorotan">
            Beberapa hal kecil yang membuat perjalanan ini menyenangkan.
          </SectionHeading>
          <div className="mt-12 border-t border-rule">
            {highlights.map((item) => (
              <a
                key={item.title}
                href={item.url}
                target="_blank"
                rel="noreferrer"
                className="grid gap-3 border-b border-rule py-7 md:grid-cols-[9rem_7rem_1fr_auto] md:items-center md:gap-5"
              >
                <time className="font-mono text-sm text-muted-foreground">{item.date}</time>
                <span className="w-fit rounded-full bg-primary-soft px-3 py-1 text-xs font-medium text-accent-foreground">
                  {item.tag}
                </span>
                <span className="font-medium leading-relaxed text-foreground">{item.title}</span>
                <ArrowUpRight className="hidden h-5 w-5 text-primary md:block" />
              </a>
            ))}
          </div>
          <div className="mt-8 text-center">
            <Button asChild variant="outline">
              <a href={profile.linkedin} target="_blank" rel="noreferrer">
                Lihat cerita lainnya <ArrowUpRight />
              </a>
            </Button>
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section id="tentang" className="scroll-mt-20 px-6 py-24 md:py-32">
        <div className="mx-auto max-w-6xl">
          <SectionHeading eyebrow="Kenalan dulu" title="Di balik layar, ada Denny." />
          <div className="mt-14 grid items-center gap-12 md:grid-cols-[1.05fr_0.95fr]">
            <div>
              <p className="font-display text-3xl leading-snug text-foreground md:text-4xl">
                Senang membuat teknologi terasa sedikit lebih mudah untuk semua orang.
              </p>
              <div className="mt-7 space-y-5 leading-relaxed text-muted-foreground">
                {profile.about.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
              <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-sm text-foreground">
                <span className="inline-flex items-center gap-2"><MapPin className="h-4 w-4 text-primary" /> {profile.location}</span>
                <span className="inline-flex items-center gap-2"><GraduationCap className="h-4 w-4 text-primary" /> {education[0]?.degree}</span>
              </div>
            </div>
            <div className="overflow-hidden rounded-[2rem] border border-rule shadow-paper">
              <img
                src={teamImg}
                alt="Ilustrasi anime Denny dan perawat berbincang santai di depan laptop"
                className="aspect-[3/2] w-full object-cover"
                width={1200}
                height={800}
                loading="lazy"
              />
            </div>
          </div>

          <div className="mt-16 grid grid-cols-2 overflow-hidden rounded-2xl border border-rule glass md:grid-cols-4">
            {profile.stats.map((stat) => (
              <div key={stat.label} className="border-b border-r border-rule p-6 text-center last:border-r-0 md:border-b-0 md:p-8">
                <p className="text-gradient font-display text-4xl md:text-5xl">{stat.value}</p>
                <p className="mt-2 text-sm text-muted-foreground">{stat.label}</p>
              </div>
            ))}
          </div>

          <div className="mt-20 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value, index) => (
              <div key={value.title} className="border-t border-rule pt-5">
                <p className="font-script text-2xl text-pink">0{index + 1}</p>
                <h3 className="mt-2 font-display text-2xl text-foreground">{value.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{value.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience */}
      <section id="pengalaman" className="scroll-mt-16 bg-ink-glow px-6 py-24 text-ink-foreground md:py-32">
        <div className="mx-auto max-w-5xl">
          <SectionHeading eyebrow="Perjalanan sejauh ini" title="Pengalaman" light>
            Dari mencoba membuat web sampai membantu menjaga sistem rumah sakit.
          </SectionHeading>
          <div className="mt-14 space-y-8">
            {experiences.map((experience) => (
              <article key={experience.org} className="rounded-2xl border border-ink-line bg-ink/40 p-7 md:p-10">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <p className="font-mono text-sm text-ink-muted">{experience.duration}</p>
                  {experience.current && (
                    <span className="rounded-full bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground">Sekarang di sini</span>
                  )}
                </div>
                <h3 className="mt-4 font-display text-3xl md:text-4xl">{experience.org}</h3>
                <p className="mt-2 text-sm text-ink-muted">{experience.place} · {experience.kind}</p>
                {experience.employers && (
                  <p className="mt-3 text-sm text-ink-muted">Bersama {experience.employers.join(" · ")}</p>
                )}
                <div className="mt-7 grid gap-7 md:grid-cols-[0.8fr_1.2fr]">
                  <ul className="space-y-3">
                    {experience.roles.map((role) => (
                      <li key={role.period} className="border-l-2 border-brass pl-4">
                        <p className="font-semibold text-ink-foreground">{role.title}</p>
                        <p className="mt-1 font-mono text-xs text-ink-muted">{role.period}</p>
                      </li>
                    ))}
                  </ul>
                  <ul className="space-y-2.5">
                    {experience.points.map((point) => (
                      <li key={point} className="flex gap-3 text-sm leading-relaxed text-ink-muted">
                        <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
          {education.map((item) => (
            <div key={item.school} className="mt-12 flex flex-col gap-5 border-t border-ink-line pt-10 sm:flex-row sm:items-center">
              <span className="icon-3d h-14 w-14 shrink-0"><GraduationCap className="h-6 w-6" /></span>
              <div className="flex-1">
                <p className="eyebrow text-ink-muted">Pendidikan</p>
                <h3 className="mt-2 font-display text-2xl">{item.school}</h3>
                <p className="mt-1 text-ink-muted">{item.degree} · IPK {item.gpa}</p>
              </div>
              <p className="font-mono text-sm text-brass">{item.period}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Skills & certifications */}
      <section id="keahlian" className="scroll-mt-20 px-6 py-24 md:py-32">
        <div className="mx-auto max-w-6xl">
          <SectionHeading eyebrow="Yang bisa saya bantu" title="Keahlian">
            Kalau komputer mendadak rewel atau jaringan mulai aneh, di sinilah saya biasanya mulai.
          </SectionHeading>

          <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {skillGroups.map((group, index) => {
              const Icon = skillIcons[index] ?? MonitorCog;
              return (
                <article key={group.title} className="glass rounded-2xl border border-border p-7">
                  <span className="icon-3d h-12 w-12"><Icon className="h-5 w-5" /></span>
                  <h3 className="mt-5 font-display text-2xl text-foreground">{group.title}</h3>
                  <ul className="mt-5 space-y-2.5">
                    {group.items.map((skill) => (
                      <li key={skill} className="flex items-center gap-2.5 text-sm text-muted-foreground">
                        <span className="h-1.5 w-1.5 rounded-full bg-primary" /> {skill}
                      </li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>

          <div className="mt-20 grid gap-12 lg:grid-cols-[1.4fr_0.6fr]">
            <div>
              <p className="eyebrow">(Sertifikat)</p>
              <h3 className="mt-3 font-display text-3xl text-foreground">Terus belajar, dikit-dikit.</h3>
              <div className="mt-7 space-y-4">
                {certifications.map((certificate) => (
                  <DocumentCard key={certificate.title} url={certificate.url} className="flex-col p-6">
                    <div className="flex items-start gap-4">
                      <span className="icon-3d h-11 w-11 shrink-0"><Award className="h-5 w-5" /></span>
                      <div>
                        <h4 className="font-semibold leading-snug text-foreground">{certificate.title}</h4>
                        <p className="mt-1 text-sm text-muted-foreground">{certificate.issuer}</p>
                        {certificate.period && <p className="mt-1 font-mono text-xs text-muted-foreground">{certificate.period}</p>}
                      </div>
                    </div>
                  </DocumentCard>
                ))}
              </div>
            </div>
            <div>
              <p className="eyebrow">(Bahasa)</p>
              <h3 className="mt-3 font-display text-3xl text-foreground">Ngobrol pakai</h3>
              <ul className="mt-7 space-y-4">
                {languages.map((language) => (
                  <li key={language.name} className="border-b border-rule pb-4">
                    <div className="flex items-center justify-between gap-4">
                      <span className="inline-flex items-center gap-2 font-display text-xl text-foreground"><Languages className="h-4 w-4 text-primary" /> {language.name}</span>
                      <span className="text-sm text-muted-foreground">{language.level}</span>
                    </div>
                  </li>
                ))}
              </ul>
              <div className="mt-8 flex flex-wrap gap-2">
                {softSkills.map((skill) => (
                  <span key={skill} className="rounded-full bg-primary-soft px-3 py-1.5 text-xs text-accent-foreground">{skill}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="overflow-hidden border-y border-rule py-5" aria-hidden="true">
        <div className="animate-marquee flex w-max gap-8">
          {[...allSkills, ...allSkills].map((skill, index) => (
            <span key={`${skill}-${index}`} className="flex items-center gap-8 whitespace-nowrap font-display text-xl text-muted-foreground">
              {skill}<Sparkles className="h-4 w-4 text-primary" />
            </span>
          ))}
        </div>
      </div>

      {/* Projects & publication */}
      <section id="proyek" className="scroll-mt-20 px-6 py-24 md:py-32">
        <div className="mx-auto max-w-6xl">
          <SectionHeading eyebrow="Pernah saya buat" title="Proyek kecil, manfaat nyata.">
            Bukan cuma memperbaiki—kadang saya juga merakit sesuatu dari nol.
          </SectionHeading>
          <div className="mt-14 grid gap-6 md:grid-cols-2">
            {projects.map((project) => (
              <article key={project.title} className="glass flex flex-col rounded-[2rem] border border-border p-8 md:p-10">
                <div className="flex items-center justify-between gap-4">
                  <span className="icon-3d h-12 w-12"><FolderGit2 className="h-5 w-5" /></span>
                  <span className="font-mono text-sm text-muted-foreground">{project.type} · {project.year}</span>
                </div>
                <h3 className="mt-6 font-display text-3xl leading-snug text-foreground">{project.title}</h3>
                <p className="mt-4 leading-relaxed text-muted-foreground">{project.summary}</p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {project.tech.map((tech) => (
                    <span key={tech} className="rounded-full bg-primary-soft px-3 py-1 text-xs text-accent-foreground">{tech}</span>
                  ))}
                </div>
                <div className="mt-auto flex flex-wrap gap-5 pt-8 text-sm font-medium">
                  {project.url ? (
                    <a href={project.url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-primary">
                      Lihat proyek <ArrowUpRight className="h-4 w-4" />
                    </a>
                  ) : (
                    <span className="text-xs text-muted-foreground">Tautan demo segera hadir</span>
                  )}
                  {project.repo && (
                    <a href={project.repo} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-primary">
                      <Code2 className="h-4 w-4" /> Kode
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>

          <div className="mt-20">
            <p className="eyebrow">(Publikasi)</p>
            <h3 className="mt-3 font-display text-3xl text-foreground">Pernah naik cetak juga.</h3>
            {publications.map((publication) => (
              <DocumentCard key={publication.title} url={publication.url} className="mt-7 flex-col rounded-[2rem] p-8 md:p-10">
                <div className="flex flex-col gap-5 md:flex-row">
                  <span className="icon-3d h-14 w-14 shrink-0"><FileText className="h-6 w-6" /></span>
                  <div>
                    <h4 className="font-display text-2xl leading-snug text-foreground md:text-3xl">{publication.title}</h4>
                    <p className="mt-3 leading-relaxed text-muted-foreground">{publication.summary}</p>
                  </div>
                </div>
              </DocumentCard>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="kontak" className="scroll-mt-16 bg-hero px-6 py-24 text-ink-foreground md:py-32">
        <div className="mx-auto max-w-4xl text-center">
          <SectionHeading eyebrow="Sapa saya" title="Ada yang bisa saya bantu?" light>
            Mau ngobrol soal IT, bertukar cerita, atau punya ide proyek? Kirim pesan saja. Tidak perlu pakai bahasa formal.
          </SectionHeading>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <Button asChild size="lg">
              <a href={profile.whatsapp} target="_blank" rel="noreferrer"><MessageCircle /> Chat WhatsApp</a>
            </Button>
            <Button asChild size="lg" variant="outline">
              <a href={`mailto:${profile.email}`}><Mail /> Kirim email</a>
            </Button>
            <Button asChild size="lg" variant="outline">
              <a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin /> LinkedIn</a>
            </Button>
          </div>
          <p className="mt-8 break-all font-mono text-sm text-ink-muted">{profile.email}</p>
        </div>
      </section>
    </>
  );
}
