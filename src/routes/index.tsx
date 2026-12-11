import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowDown,
  ArrowUpRight,
  Award,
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
} from "lucide-react";
import type { ReactNode } from "react";

import heroImg from "@/assets/hero-anime.jpg";
import teamImg from "@/assets/teamwork-anime.jpg";
import soloImg from "@/assets/solo-anime.jpg";
import { DocumentCard } from "@/components/portfolio/DocumentCard";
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
  subtitle,
  children,
  light = false,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
  children?: ReactNode;
  light?: boolean;
}) {
  return (
    <div className="mx-auto max-w-3xl text-center">
      <p className={`font-display text-sm tracking-[0.12em] ${light ? "text-ink-muted" : "text-muted-foreground"}`}>
        （{eyebrow}）
      </p>
      <h2
        className={`mt-2 font-script text-7xl leading-[1.15] md:text-8xl ${
          light ? "text-ink-foreground" : "text-foreground"
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mt-1 font-mono text-xs uppercase tracking-[0.4em] ${
            light ? "text-ink-muted" : "text-muted-foreground"
          }`}
        >
          {subtitle}
        </p>
      )}
      <div className={`mx-auto mt-7 h-px w-24 ${light ? "bg-ink-line" : "bg-rule"}`} aria-hidden="true" />
      {children && (
        <p className={`mx-auto mt-6 max-w-xl leading-relaxed ${light ? "text-ink-muted" : "text-muted-foreground"}`}>
          {children}
        </p>
      )}
    </div>
  );
}

function Index() {
  return (
    <>
      {/* Split main visual and news, following the reference site's opening composition. */}
      <section id="beranda" className="bg-hero overflow-hidden">
        <div className="grid lg:min-h-svh lg:grid-cols-[57%_43%]">
          <div className="relative min-h-[58svh] lg:min-h-svh">
            <img
              src={heroImg}
              alt="Ilustrasi anime Denny menatap langit senja dari ruang IT rumah sakit"
              className="absolute inset-0 h-full w-full object-cover"
              width={1100}
              height={1100}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent" aria-hidden="true" />
            <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-5 p-6 text-ink-foreground md:p-9">
              <div>
                <p className="font-script text-4xl">Denny Setiawan</p>
                <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.3em] text-ink-muted">IT Staff · RSUD Nganjuk</p>
              </div>
              <p className="hidden font-mono text-[10px] uppercase tracking-[0.25em] text-ink-muted sm:block">Madiun, Jawa Timur</p>
            </div>
          </div>

          <div className="relative flex min-h-svh flex-col px-6 pb-10 pt-24 sm:px-10 lg:px-12 lg:pt-20">
            <div className="flex flex-1 flex-col items-center justify-center py-12 text-center">
              <p className="animate-rise font-display text-xs tracking-[0.2em] text-ink-muted">（ PORTOFOLIO IT · 2026 ）</p>
              <h1 className="animate-rise mt-5 font-display text-4xl leading-tight text-primary xl:text-5xl [animation-delay:80ms]">
                （ {profile.name} ）
              </h1>
              <p className="animate-rise mt-2 font-script text-4xl text-ink-foreground sm:text-5xl [animation-delay:140ms]">
                IT support, tanpa ribet.
              </p>
              <p className="animate-rise mx-auto mt-6 max-w-md text-sm leading-relaxed text-ink-muted [animation-delay:200ms]">
                Menjaga komputer, jaringan, dan sistem di {profile.workplace}, supaya teman-teman bisa fokus merawat pasien.
              </p>
              <div className="animate-rise mt-8 flex flex-wrap justify-center gap-6 text-sm [animation-delay:260ms]">
                <a href="#tentang" className="inline-flex items-center gap-2 border-b border-primary pb-1 text-primary">
                  Kenalan dulu <ArrowDown className="h-4 w-4" />
                </a>
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 border-b border-ink-line pb-1 text-ink-muted"
                >
                  <Linkedin className="h-4 w-4" /> LinkedIn
                </a>
              </div>
            </div>

            <div id="sorotan" className="scroll-mt-24 border-t border-ink-line pt-5">
              <div className="flex items-end justify-between gap-4">
                <div>
                  <p className="font-display text-xs text-ink-muted">（ Kabar terbaru ）</p>
                  <h2 className="mt-1 font-script text-6xl leading-none text-ink-foreground">Sorotan</h2>
                </div>
                <p className="hidden pb-1 font-mono text-[10px] uppercase tracking-[0.3em] text-ink-muted sm:block">Cerita & kabar</p>
              </div>
              <div className="mt-5 border-t border-ink-line">
                {highlights.map((item) => (
                  <a
                    key={item.title}
                    href={item.url}
                    target="_blank"
                    rel="noreferrer"
                    className="grid gap-2 border-b border-ink-line py-4 sm:grid-cols-[7.5rem_1fr_auto] sm:items-center sm:gap-4"
                  >
                    <time className="font-mono text-xs text-ink-muted">{item.date}</time>
                    <span className="text-sm font-medium leading-relaxed text-ink-foreground">
                      <span className="mr-2 text-pink">{item.tag}</span>
                      {item.title}
                    </span>
                    <ArrowUpRight className="hidden h-4 w-4 text-primary sm:block" />
                  </a>
                ))}
              </div>
              <div className="mt-4 text-right">
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.15em] text-ink-muted"
                >
                  Cerita lainnya <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </div>

            <div className="absolute right-3 top-1/2 hidden -translate-y-1/2 flex-col items-center gap-5 text-ink-foreground xl:flex">
              <span className="font-mono text-[9px] uppercase tracking-[0.25em] [writing-mode:vertical-rl]">Mari terhubung</span>
              <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn Denny">
                <Linkedin className="h-4 w-4" />
              </a>
              <a href={`mailto:${profile.email}`} aria-label="Email Denny">
                <Mail className="h-4 w-4" />
              </a>
              <a href={profile.whatsapp} target="_blank" rel="noreferrer" aria-label="WhatsApp Denny">
                <MessageCircle className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Introduction: framed illustration, a short statement, then quiet details. */}
      <section id="tentang" className="scroll-mt-20 px-6 py-24 md:py-32">
        <div className="mx-auto max-w-6xl">
          <SectionHeading eyebrow="Kenalan dulu" title="Tentang" subtitle="Denny Setiawan" />
          <div className="mt-14 grid gap-6 md:grid-cols-2">
            <figure className="border border-rule bg-card p-2 shadow-paper">
              <img
                src={soloImg}
                alt="Ilustrasi anime Denny bekerja sendirian di ruang IT rumah sakit saat senja, di depan dua monitor"
                className="aspect-[3/2] w-full object-cover"
                width={1200}
                height={800}
                loading="lazy"
              />
              <figcaption className="px-2 pb-1 pt-3 font-script text-2xl text-pink">
                sendirian, di depan dua monitor
              </figcaption>
            </figure>
            <figure className="border border-rule bg-card p-2 shadow-paper">
              <img
                src={teamImg}
                alt="Ilustrasi anime Denny dan perawat berbincang santai di depan laptop"
                className="aspect-[3/2] w-full object-cover"
                width={1200}
                height={800}
                loading="lazy"
              />
              <figcaption className="px-2 pb-1 pt-3 font-script text-2xl text-pink">
                ngobrol santai sama perawat
              </figcaption>
            </figure>
          </div>

          <div className="mt-14 grid gap-10 md:grid-cols-[0.8fr_1.2fr] md:gap-16">
            <div>
              <p className="font-display text-3xl leading-snug text-foreground md:text-4xl">
                Senang membuat teknologi terasa sedikit lebih mudah untuk semua orang.
              </p>
              <div className="mt-8 space-y-3 text-sm text-muted-foreground">
                <p className="inline-flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-primary" /> {profile.location}
                </p>
                <p className="flex items-center gap-2">
                  <GraduationCap className="h-4 w-4 text-primary" /> {education[0]?.degree}
                </p>
              </div>
            </div>
            <div className="space-y-5 leading-relaxed text-muted-foreground">
              {profile.about.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>

          <div className="mt-16 grid grid-cols-2 border-y border-rule md:grid-cols-4">
            {profile.stats.map((stat) => (
              <div key={stat.label} className="border-r border-rule px-4 py-7 text-center last:border-r-0">
                <p className="font-display text-4xl text-foreground md:text-5xl">{stat.value}</p>
                <p className="mt-2 text-sm text-muted-foreground">{stat.label}</p>
              </div>
            ))}
          </div>

          <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value, index) => (
              <div key={value.title} className="border-t border-rule pt-5">
                <p className="font-script text-3xl text-pink">0{index + 1}</p>
                <h3 className="mt-2 font-display text-2xl text-foreground">{value.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{value.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience is presented as an editorial list instead of floating cards. */}
      <section id="pengalaman" className="scroll-mt-16 border-t border-rule px-6 py-24 md:py-32">
        <div className="mx-auto max-w-6xl">
          <SectionHeading eyebrow="Perjalanan sejauh ini" title="Pengalaman" subtitle="Kerja & belajar">
            Dari mencoba membuat web sampai membantu menjaga sistem rumah sakit.
          </SectionHeading>
          <div className="mt-14 border-t border-rule">
            {experiences.map((experience, index) => (
              <article key={experience.org} className="grid gap-8 border-b border-rule py-10 md:grid-cols-[0.75fr_1.25fr] md:py-14">
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <p className="font-mono text-sm text-muted-foreground">{experience.duration}</p>
                    <span className="font-script text-3xl text-pink">0{index + 1}</span>
                  </div>
                  <h3 className="mt-5 font-display text-3xl leading-tight text-foreground md:text-4xl">{experience.org}</h3>
                  <p className="mt-3 text-sm text-muted-foreground">{experience.place} · {experience.kind}</p>
                  {experience.current && <p className="mt-4 text-sm font-medium text-pink">● Sekarang di sini</p>}
                  {experience.employers && (
                    <p className="mt-5 text-xs leading-relaxed text-muted-foreground">Bersama {experience.employers.join(" · ")}</p>
                  )}
                </div>
                <div>
                  <ul className="space-y-3">
                    {experience.roles.map((role) => (
                      <li key={role.period} className="flex flex-wrap items-center justify-between gap-2 border-l-2 border-primary pl-4">
                        <p className="font-semibold text-foreground">{role.title}</p>
                        <p className="font-mono text-xs text-muted-foreground">{role.period}</p>
                      </li>
                    ))}
                  </ul>
                  <ul className="mt-7 space-y-2.5">
                    {experience.points.map((point) => (
                      <li key={point} className="flex gap-3 text-sm leading-relaxed text-muted-foreground">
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
            <div key={item.school} className="mt-12 grid gap-5 sm:grid-cols-[auto_1fr_auto] sm:items-center">
              <span className="icon-3d h-14 w-14"><GraduationCap className="h-6 w-6" /></span>
              <div>
                <p className="font-display text-sm text-muted-foreground">（ Pendidikan ）</p>
                <h3 className="mt-2 font-display text-2xl text-foreground">{item.school}</h3>
                <p className="mt-1 text-muted-foreground">{item.degree} · IPK {item.gpa}</p>
              </div>
              <p className="font-mono text-sm text-muted-foreground">{item.period}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Skills and certificates use the same compact staff/cast-like list rhythm. */}
      <section id="keahlian" className="scroll-mt-20 border-t border-rule px-6 py-24 md:py-32">
        <div className="mx-auto max-w-6xl">
          <SectionHeading eyebrow="Yang bisa saya bantu" title="Keahlian" subtitle="Teknisi & teman ngobrol">
            Kalau komputer mendadak rewel atau jaringan mulai aneh, di sinilah saya biasanya mulai.
          </SectionHeading>

          <div className="mt-14 border-t border-rule">
            {skillGroups.map((group, index) => {
              const Icon = skillIcons[index] ?? MonitorCog;
              return (
                <article key={group.title} className="grid gap-5 border-b border-rule py-6 md:grid-cols-[0.35fr_0.65fr] md:items-center">
                  <h3 className="flex items-center gap-4 font-display text-2xl text-foreground">
                    <span className="icon-3d h-10 w-10 shrink-0"><Icon className="h-4 w-4" /></span>
                    {group.title}
                  </h3>
                  <ul className="flex flex-wrap gap-x-5 gap-y-2.5">
                    {group.items.map((skill) => (
                      <li key={skill} className="inline-flex items-center gap-2.5 text-sm text-muted-foreground">
                        <span className="h-1 w-1 rounded-full bg-primary" /> {skill}
                      </li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>

          <div className="mt-20 grid gap-14 lg:grid-cols-[1.35fr_0.65fr]">
            <div>
              <p className="font-display text-sm text-muted-foreground">（ Sertifikat ）</p>
              <h3 className="mt-1 font-script text-5xl text-foreground">Terus belajar.</h3>
              <div className="mt-7 border-t border-rule">
                {certifications.map((certificate) => (
                  <DocumentCard key={certificate.title} url={certificate.url} className="flex-col py-5">
                    <div className="flex items-start gap-4">
                      <Award className="mt-1 h-5 w-5 shrink-0 text-primary" />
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
              <p className="font-display text-sm text-muted-foreground">（ Bahasa ）</p>
              <h3 className="mt-1 font-script text-5xl text-foreground">Ngobrol pakai</h3>
              <ul className="mt-7 border-t border-rule">
                {languages.map((language) => (
                  <li key={language.name} className="border-b border-rule py-4">
                    <div className="flex items-center justify-between gap-4">
                      <span className="inline-flex items-center gap-2 font-display text-xl text-foreground">
                        <Languages className="h-4 w-4 text-primary" /> {language.name}
                      </span>
                      <span className="text-sm text-muted-foreground">{language.level}</span>
                    </div>
                  </li>
                ))}
              </ul>
              <div className="mt-8 flex flex-wrap gap-x-4 gap-y-2">
                {softSkills.map((skill) => (
                  <span key={skill} className="text-sm text-muted-foreground">{skill}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Project entries borrow the numbered ticket/panel layout of the reference. */}
      <section id="proyek" className="scroll-mt-20 border-t border-rule px-6 py-24 md:py-32">
        <div className="mx-auto max-w-6xl">
          <SectionHeading eyebrow="Pernah saya buat" title="Proyek" subtitle="Dirakit dari nol">
            Bukan cuma memperbaiki—kadang saya juga merakit sesuatu dari nol.
          </SectionHeading>
          <div className="mt-14 grid gap-6 md:grid-cols-2">
            {projects.map((project, index) => (
              <article key={project.title} className="flex flex-col border border-rule bg-card p-7 shadow-paper md:p-9">
                <div className="flex items-center justify-between gap-4 border-b border-rule pb-5">
                  <span className="font-mono text-sm text-muted-foreground">Project / 0{index + 1}</span>
                  <FolderGit2 className="h-5 w-5 text-primary" />
                </div>
                <p className="mt-6 font-mono text-xs uppercase tracking-[0.15em] text-pink">{project.type} · {project.year}</p>
                <h3 className="mt-4 font-display text-3xl leading-snug text-foreground">{project.title}</h3>
                <p className="mt-4 leading-relaxed text-muted-foreground">{project.summary}</p>
                <p className="mt-6 text-sm text-muted-foreground">{project.tech.join(" · ")}</p>
                <div className="mt-auto flex flex-wrap gap-5 border-t border-rule pt-5 text-sm font-medium">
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
            <p className="font-display text-sm text-muted-foreground">（ Publikasi ）</p>
            <h3 className="mt-1 font-script text-5xl text-foreground">Pernah naik cetak juga.</h3>
            {publications.map((publication) => (
              <DocumentCard key={publication.title} url={publication.url} className="mt-7 flex-col border-y py-8">
                <div className="flex flex-col gap-5 md:flex-row">
                  <FileText className="h-7 w-7 shrink-0 text-primary" />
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

      {/* Closing night scene. */}
      <section id="kontak" className="bg-hero scroll-mt-16 px-6 py-24 text-ink-foreground md:py-32">
        <div className="mx-auto max-w-4xl text-center">
          <SectionHeading eyebrow="Sapa saya" title="Kontak" subtitle="Jangan sungkan" light>
            Mau ngobrol soal IT, bertukar cerita, atau punya ide proyek? Kirim pesan saja. Tidak perlu pakai bahasa formal.
          </SectionHeading>
          <div className="mt-12 flex flex-wrap justify-center gap-x-8 gap-y-5">
            <a href={profile.whatsapp} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 border-b border-primary pb-2 text-primary">
              <MessageCircle className="h-4 w-4" /> Chat WhatsApp
            </a>
            <a href={`mailto:${profile.email}`} className="inline-flex items-center gap-2 border-b border-ink-line pb-2 text-ink-foreground">
              <Mail className="h-4 w-4" /> Kirim email
            </a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 border-b border-ink-line pb-2 text-ink-foreground">
              <Linkedin className="h-4 w-4" /> LinkedIn
            </a>
          </div>
          <p className="mt-9 break-all font-mono text-sm text-ink-muted">{profile.email}</p>
        </div>
      </section>
    </>
  );
}
