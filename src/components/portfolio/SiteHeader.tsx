import { Linkedin, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import { navItems, profile } from "@/data/profile";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // The night sky gradually becomes daylight while the single page is scrolled.
  useEffect(() => {
    const update = () => {
      const height = window.innerHeight;
      const night = Math.min(1, Math.max(0, 1 - (window.scrollY - height * 0.2) / (height * 0.9)));
      const root = document.documentElement;
      root.style.setProperty("--night", night.toFixed(3));
      root.dataset["sky"] = night < 0.5 ? "day" : "night";
      setScrolled(window.scrollY > 24);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-30 border-b ${
        scrolled || open ? "border-border bg-background/85 backdrop-blur" : "border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        <a href="/#beranda" className="flex items-center gap-2.5" onClick={() => setOpen(false)}>
          <span className="icon-3d flex h-8 w-8 items-center justify-center rounded-full font-display text-sm font-semibold">
            DS
          </span>
          <span className="font-display text-lg text-foreground">{profile.shortName}</span>
        </a>
        <nav className="hidden items-center gap-1 md:flex" aria-label="Bagian halaman">
          {navItems.map((item) => (
            <a key={item.to} href={item.to} className="nav-link">
              {item.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <Button asChild size="sm" className="hidden sm:inline-flex">
            <a href={profile.linkedin} target="_blank" rel="noreferrer">
              <Linkedin /> LinkedIn
            </a>
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            aria-label={open ? "Tutup menu" : "Buka menu"}
            aria-expanded={open}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X /> : <Menu />}
          </Button>
        </div>
      </div>
      {open && (
        <nav className="border-t border-border bg-background px-6 py-3 md:hidden" aria-label="Bagian halaman seluler">
          {navItems.map((item) => (
            <a
              key={item.to}
              href={item.to}
              onClick={() => setOpen(false)}
              className="block rounded-md px-3 py-2.5 text-foreground"
            >
              {item.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
