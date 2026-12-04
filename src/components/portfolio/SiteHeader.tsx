import { Link } from "@tanstack/react-router";
import { Linkedin, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import { navItems, profile } from "@/data/profile";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  // Night sky at the top, daylight after scrolling down (like bocchi.rocks)
  useEffect(() => {
    const update = () => {
      const h = window.innerHeight;
      // Night layer fades gradually from 20% to 110% of the first screen
      const night = Math.min(1, Math.max(0, 1 - (window.scrollY - h * 0.2) / (h * 0.9)));
      const root = document.documentElement;
      root.style.setProperty("--night", night.toFixed(3));
      root.dataset["sky"] = night < 0.5 ? "day" : "night";
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);
  return (
    <header className="sticky top-0 z-30 border-b border-border bg-background/85 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <Link to="/" className="flex items-center gap-2.5" onClick={() => setOpen(false)}>
          <span className="flex h-8 w-8 items-center justify-center icon-3d rounded-full font-display text-sm font-semibold text-primary-foreground">
            DS
          </span>
          <span className="font-display text-lg text-foreground">{profile.shortName}</span>
        </Link>
        <nav className="hidden items-center gap-1 md:flex">
          {navItems.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              activeOptions={{ exact: true }}
              className="nav-link"
              activeProps={{ "data-active": "true" }}
            >
              {n.label}
            </Link>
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
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X /> : <Menu />}
          </Button>
        </div>
      </div>
      {open && (
        <nav className="border-t border-border bg-background px-6 py-3 md:hidden">
          {navItems.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              activeOptions={{ exact: true }}
              onClick={() => setOpen(false)}
              className="block rounded-md px-3 py-2.5 text-foreground data-[active=true]:bg-primary-soft data-[active=true]:text-accent-foreground"
              activeProps={{ "data-active": "true" }}
            >
              {n.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
