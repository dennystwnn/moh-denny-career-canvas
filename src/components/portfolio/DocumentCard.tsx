import type { ReactNode } from "react";
import { ArrowUpRight, Clock } from "lucide-react";

import { cn } from "@/lib/utils";

/** Card that opens the original document in a new tab when `url` is set. */
export function DocumentCard({ url, className, children }: { url: string; className?: string; children: ReactNode }) {
  const base = cn("flex rounded-xl border border-border bg-card", className);

  if (!url) {
    return (
      <div className={base}>
        {children}
        <span className="mt-auto inline-flex items-center gap-1.5 pt-4 text-xs text-muted-foreground">
          <Clock className="h-3.5 w-3.5" /> Tautan dokumen segera hadir
        </span>
      </div>
    );
  }

  return (
    <a href={url} target="_blank" rel="noreferrer" className={cn(base, "card-lift group")}>
      {children}
      <span className="mt-auto inline-flex items-center gap-1.5 pt-4 text-sm font-medium text-primary group-hover:underline">
        Lihat dokumen asli <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
      </span>
    </a>
  );
}
