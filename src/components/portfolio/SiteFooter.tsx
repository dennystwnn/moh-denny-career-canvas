import { ArrowUp, ArrowUpRight } from "lucide-react";

import { navItems, profile } from "@/data/profile";

export function SiteFooter() {
  return (
    <footer className="bg-ink-glow text-ink-foreground">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-14 md:grid-cols-[1.5fr_1fr_1fr]">
        <div>
          <p className="eyebrow text-ink-muted">Sampai jumpa!</p>
          <p className="mt-4 font-display text-3xl leading-tight">{profile.name}</p>
          <p className="mt-3 max-w-sm text-sm text-ink-muted">{profile.headline}</p>
        </div>
        <div>
          <p className="font-mono text-sm text-brass">Jelajahi halaman</p>
          <ul className="mt-4 grid grid-cols-2 gap-2 text-sm">
            {navItems.map((item) => (
              <li key={item.to}>
                <a href={item.to} className="text-ink-foreground/80">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="font-mono text-sm text-brass">Mari terhubung</p>
          <ul className="mt-4 space-y-2 text-sm">
            <li><a href={`mailto:${profile.email}`} className="break-all text-ink-foreground/80">{profile.email}</a></li>
            <li><a href={profile.whatsapp} target="_blank" rel="noreferrer" className="text-ink-foreground/80">WhatsApp {profile.phone}</a></li>
            <li>
              <a href={profile.linkedin} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-ink-foreground/80">
                LinkedIn <ArrowUpRight className="h-4 w-4" />
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-ink-line">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-6">
          <p className="text-xs text-ink-muted">© {new Date().getFullYear()} {profile.name} · Dibuat dengan kopi dan rasa penasaran.</p>
          <a href="/#beranda" aria-label="Kembali ke atas" className="icon-3d h-10 w-10 shrink-0"><ArrowUp className="h-4 w-4" /></a>
        </div>
      </div>
    </footer>
  );
}
