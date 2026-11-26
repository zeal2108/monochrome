import { ArrowRight, Plus } from "lucide-react";

import { cn } from "@/lib/utils";

export type FeatureVisualKind = "focus" | "library" | "capture";

export default function FeatureVisual({
  kind,
  expanded = false,
}: {
  kind: FeatureVisualKind;
  expanded?: boolean;
}) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "relative w-full overflow-hidden border border-border bg-background p-3",
        expanded ? "min-h-44 sm:min-h-52 sm:p-5" : "h-24 sm:h-28",
      )}
    >
      {kind === "focus" && (
        <div className="flex h-full flex-col gap-2">
          <div className="flex items-center justify-between font-mono text-[0.55rem] uppercase tracking-[0.1em] text-muted-foreground">
            <span>Notes / New</span>
            <span className="size-1.5 bg-primary" />
          </div>
          <div className="h-3 border border-border/80 bg-card/60" />
          <div className="flex min-h-0 flex-1 border border-primary/80 bg-card px-2 py-1.5">
            <span className="font-mono text-[0.55rem] text-muted-foreground">Start writing</span>
            <span className="ml-0.5 h-2.5 w-px bg-primary" />
          </div>
          {expanded && (
            <span className="font-mono text-[0.55rem] uppercase tracking-[0.1em] text-muted-foreground">
              Markdown supported
            </span>
          )}
        </div>
      )}

      {kind === "library" && (
        <div className="flex h-full flex-col gap-2">
          <div className="flex items-center justify-between border-b border-border pb-1.5 font-mono text-[0.55rem] uppercase tracking-[0.1em] text-foreground">
            <span>Local notes</span>
            <Plus className="size-2.5 text-primary" />
          </div>
          <div className="grid min-h-0 flex-1 grid-cols-2 gap-2">
            {[0, 1].map((item) => (
              <div key={item} className="flex flex-col gap-2 border border-border bg-card/70 p-2">
                <div className="h-1 w-2/3 bg-foreground/70" />
                <div className="h-px w-full bg-muted-foreground/40" />
                <div className="h-px w-3/4 bg-muted-foreground/40" />
                {expanded && <div className="mt-auto h-px w-1/2 bg-primary/70" />}
              </div>
            ))}
          </div>
        </div>
      )}

      {kind === "capture" && (
        <div className="flex h-full items-center justify-between gap-1.5 font-mono text-[0.6rem] uppercase tracking-[0.04em] sm:text-[0.55rem]">
          <div className="flex h-12 min-w-0 flex-1 items-center justify-center border border-border bg-card px-1 text-center text-foreground">
            {expanded ? "New note" : "New"}
          </div>
          <ArrowRight className="size-3 shrink-0 text-primary" />
          <div className="flex h-12 min-w-0 flex-1 items-center justify-center border border-border bg-card px-1 text-center text-foreground">
            Write
          </div>
          <ArrowRight className="size-3 shrink-0 text-primary" />
          <div className="flex h-12 min-w-0 flex-1 items-center justify-center bg-primary px-1 text-center text-primary-foreground">
            {expanded ? "Save locally" : "Save"}
          </div>
        </div>
      )}
    </div>
  );
}
