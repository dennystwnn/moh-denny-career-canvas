import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";

import { navItems, profile } from "@/data/profile";

export function SiteFooter() {
  return (
    <footer className="mt-24 bg-ink-glow text-ink-foreground">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-14 md:grid-cols-[1.5fr_1fr_1fr]">
        <div>
          <p className="font-display text-3xl leading-tight">{profile.name}</p>
          <p className="mt-3 max-w-sm text-sm text-ink-muted">{profile.headline}</p>
        </div>
        <div>
          <p className="eyebrow text-ink-muted">Halaman</p>
          <ul className="mt-4 grid grid-cols-2 gap-2 text-sm">
            {navItems.map((n) => (
              <li key={n.to}>
                <Link to={n.to} className="text-ink-foreground/80 hover:text-ink-foreground">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="eyebrow text-ink-muted">Terhubung</p>
          <ul className="mt-4 space-y-2 text-sm">
            <li>
              <a href={`mailto:${profile.email}`} className="break-all text-ink-foreground/80 hover:text-ink-foreground">
                {profile.email}
              </a>
            </li>
            <li>
              <a href={profile.whatsapp} target="_blank" rel="noreferrer" className="text-ink-foreground/80 hover:text-ink-foreground">
                WhatsApp {profile.phone}
              </a>
            </li>
            <li>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-ink-foreground/80 hover:text-ink-foreground"
              >
                LinkedIn <ArrowUpRight className="h-4 w-4" />
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-ink-line">
        <p className="mx-auto max-w-6xl px-6 py-6 text-xs text-ink-muted">
          © {new Date().getFullYear()} {profile.name} · {profile.role}
        </p>
      </div>
    </footer>
  );
}
