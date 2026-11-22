import { createFileRoute } from "@tanstack/react-router";
import { Briefcase, GraduationCap, MapPin } from "lucide-react";

import teamImg from "@/assets/teamwork-hospital.jpg";
import { ContactCta } from "@/components/portfolio/ContactCta";
import { PageHeader } from "@/components/portfolio/PageHeader";
import { education, profile, values } from "@/data/profile";
import { pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/tentang")({
  head: () => ({
    meta: pageMeta(
      "Tentang — Moh. Denny Setiawan",
      "Kenali Moh. Denny Setiawan, lulusan Teknologi Informasi UNP Kediri dan IT Staff RSUD Nganjuk: cara kerja dan nilai yang ia pegang.",
    ),
  }),
  component: About,
});

function About() {
  return (
    <>
      <PageHeader eyebrow="Tentang saya" title="IT yang baik adalah IT yang tidak terasa.">
        {profile.intro}
      </PageHeader>

      <section className="mx-auto grid max-w-6xl gap-12 px-6 pt-16 md:grid-cols-[1fr_1.1fr] md:pt-20">
        <div className="space-y-6">
          {profile.about.map((p, i) => (
            <p
              key={i}
              className={i === 0 ? "font-display text-2xl leading-snug text-foreground" : "leading-relaxed text-foreground/80"}
            >
              {p}
            </p>
          ))}
          <dl className="grid gap-5 border-t border-rule pt-6 sm:grid-cols-2">
            <div>
              <dt className="eyebrow flex items-center gap-1.5"><Briefcase className="h-3.5 w-3.5" /> Posisi</dt>
              <dd className="mt-1.5 font-medium text-foreground">{profile.position}, {profile.workplace}</dd>
            </div>
            <div>
              <dt className="eyebrow flex items-center gap-1.5"><MapPin className="h-3.5 w-3.5" /> Lokasi</dt>
              <dd className="mt-1.5 font-medium text-foreground">{profile.location}</dd>
            </div>
            {education.map((ed) => (
              <div key={ed.school} className="sm:col-span-2">
                <dt className="eyebrow flex items-center gap-1.5"><GraduationCap className="h-3.5 w-3.5" /> Pendidikan</dt>
                <dd className="mt-1.5 font-medium text-foreground">{ed.degree}</dd>
                <dd className="text-sm text-muted-foreground">{ed.school} · {ed.period}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="overflow-hidden rounded-2xl border border-border shadow-lift">
          <img
            src={teamImg}
            alt="Staf IT berdiskusi dengan perawat di meja layanan rumah sakit"
            className="h-full min-h-80 w-full object-cover"
            width={1536}
            height={1024}
            loading="lazy"
          />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 pt-24">
        <p className="eyebrow">Nilai</p>
        <h2 className="mt-3 font-display text-4xl text-foreground md:text-5xl">Yang saya pegang dalam bekerja</h2>
        <div className="mt-10 grid gap-5 sm:grid-cols-2">
          {values.map((v, i) => (
            <div key={v.title} className="card-lift flex gap-5 rounded-xl border border-border bg-card p-6">
              <span className="font-display text-4xl text-brass">0{i + 1}</span>
              <div>
                <h3 className="text-lg font-semibold text-foreground">{v.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{v.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <ContactCta />
    </>
  );
}
