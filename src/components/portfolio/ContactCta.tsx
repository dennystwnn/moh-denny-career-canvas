import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";

export function ContactCta({ title = "Ingin berdiskusi atau bekerja sama?" }: { title?: string }) {
  return (
    <section className="mx-auto mt-24 max-w-6xl px-6">
      <div className="relative overflow-hidden cyber-cut rounded-2xl bg-gradient-primary px-8 shadow-glow py-12 text-primary-foreground md:px-14 md:py-16">
        <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full border border-primary-foreground/20" />
        <div className="pointer-events-none absolute -right-6 -top-6 h-44 w-44 rounded-full border border-primary-foreground/20" />
        <p className="eyebrow text-primary-foreground/70">Mari terhubung</p>
        <h2 className="mt-3 max-w-xl font-display text-4xl leading-tight md:text-5xl">{title}</h2>
        <Button asChild size="lg" variant="secondary" className="mt-8">
          <Link to="/kontak">
            Hubungi saya <ArrowRight />
          </Link>
        </Button>
      </div>
    </section>
  );
}
