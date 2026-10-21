"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowRight, ChevronDown, Focus, List, Plus, Zap } from "lucide-react";

import AnimatedBrandLogo from "@/components/shared/AnimatedBrandLogo";
import EditorialBackdrop from "@/components/shared/EditorialBackdrop";

const features = [
  {
    id: "feature-focus",
    icon: Focus,
    title: "Distraction Free",
    description:
      "A calm writing space designed to keep your attention where it belongs.",
    detail:
      "Start with a blank page and give each thought room to breathe. The writing space stays quiet so your words remain the center of attention.",
    graphic: "focus",
    number: "01",
    offset: "lg:mr-16",
  },
  {
    id: "feature-organize",
    icon: List,
    title: "Organized Simply",
    description:
      "Capture ideas quickly and structure them naturally over time.",
    detail:
      "Give a thought a title, save it, and come back when you need it. A simple collection lets your notes grow without asking you to organize everything first.",
    graphic: "organize",
    number: "02",
    offset: "lg:mx-8",
  },
  {
    id: "feature-speed",
    icon: Zap,
    title: "Fast By Nature",
    description:
      "Quick note creation and navigation without friction.",
    detail:
      "Go from an idea to a new note in one step. When you return, your notes are close at hand, whether you started as a guest or signed in.",
    graphic: "speed",
    number: "03",
    offset: "lg:ml-16",
  },
];

function FeatureDiagram({
  kind,
  compact = false,
}: {
  kind: string;
  compact?: boolean;
}) {
  return (
    <div
      aria-hidden="true"
      className={`relative w-full overflow-hidden border border-border bg-background/60 ${compact ? "h-24" : "h-36"}`}
    >
      <div className="absolute inset-3 border border-dashed border-border/70" />

      {kind === "focus" && (
        <>
          <div className="absolute inset-x-1/4 inset-y-5 border border-primary/50" />
          <div className="absolute inset-x-1/3 inset-y-9 border border-primary" />
          <div className="absolute top-1/2 left-1/2 size-2 -translate-x-1/2 -translate-y-1/2 bg-primary" />
          <div className="absolute top-1/2 right-3 left-3 h-px bg-border/70" />
          <div className="absolute top-3 bottom-3 left-1/2 w-px bg-border/70" />
        </>
      )}

      {kind === "organize" && (
        <div className="absolute inset-0 flex items-center justify-center gap-3 px-5">
          {[0, 1, 2].map((index) => (
            <div
              key={index}
              className="flex h-20 min-w-0 flex-1 flex-col gap-2 border border-primary/70 bg-card p-2"
              style={{ transform: `translateY(${(index - 1) * 12}px)` }}
            >
              <div className="h-1 w-1/2 bg-primary" />
              <div className="h-px w-full bg-border" />
              <div className="h-px w-3/4 bg-border" />
              <div className="h-px w-5/6 bg-border" />
            </div>
          ))}
        </div>
      )}

      {kind === "speed" && (
        <div className="absolute inset-0 flex flex-col justify-center gap-4 px-8">
          <div className="h-px w-2/3 bg-border" />
          <div className="flex items-center gap-3">
            <div className="h-px flex-1 bg-primary" />
            <ArrowRight className="size-6 text-primary" />
          </div>
          <div className="ml-8 h-px w-1/2 bg-border" />
        </div>
      )}
    </div>
  );
}

function PrimaryLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  const cornerClass =
    "pointer-events-none absolute z-20 h-3 w-3 border-primary transition-all duration-500 group-hover:h-full group-hover:w-full";

  return (
    <Link
      href={href}
      className="group relative inline-flex min-h-16 min-w-56 items-center justify-center overflow-hidden px-8 font-mono text-sm font-semibold uppercase tracking-[0.2em] text-foreground outline-none transition-colors duration-500 hover:text-primary-foreground focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-4 focus-visible:ring-offset-background"
    >
      <span className="absolute inset-0 origin-left scale-x-0 bg-primary transition-transform duration-500 ease-out group-hover:scale-x-100" />
      <span className="relative z-10 flex items-center gap-3">
        {children}
        <ArrowRight aria-hidden="true" className="size-4 transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none" />
      </span>

      <span className={`${cornerClass} top-0 left-0 border-t-2 border-l-2`} />
      <span className={`${cornerClass} top-0 right-0 border-t-2 border-r-2`} />
      <span className={`${cornerClass} right-0 bottom-0 border-r-2 border-b-2`} />
      <span className={`${cornerClass} bottom-0 left-0 border-b-2 border-l-2`} />
    </Link>
  );
}

function SecondaryLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className="group inline-flex min-h-16 items-center gap-3 border-b border-border px-2 font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground outline-none transition-colors hover:border-primary hover:text-foreground focus-visible:ring-2 focus-visible:ring-primary"
    >
      {children}
      <ArrowRight aria-hidden="true" className="size-3.5 transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none" />
    </Link>
  );
}

export default function LandingPage({ userId }: { userId: string | null }) {
  const prefersReducedMotion = useReducedMotion();
  const [expandedFeature, setExpandedFeature] = useState<string | null>(null);

  useEffect(() => {
    if (!expandedFeature) return;

    const frame = requestAnimationFrame(() => {
      document.getElementById(expandedFeature)?.scrollIntoView({
        behavior: prefersReducedMotion ? "auto" : "smooth",
        block: "start",
      });
    });

    return () => cancelAnimationFrame(frame);
  }, [expandedFeature, prefersReducedMotion]);

  return (
    <main className="relative min-h-screen w-full overflow-hidden bg-background text-foreground">
      <EditorialBackdrop />

      <div className="relative mx-auto max-w-6xl px-5 py-8 sm:px-8 sm:py-12">
        <motion.header
          initial={prefersReducedMotion ? false : { opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
          className="flex items-center justify-between gap-5"
        >
          <AnimatedBrandLogo />

          <nav className="flex items-center gap-3 sm:gap-6" aria-label="Primary navigation">
            <Link
              href={userId ? `/notes/viewAll/${userId}` : "/auth/login"}
              className="inline-flex min-h-11 items-center font-mono text-[0.65rem] uppercase tracking-[0.2em] text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary sm:text-xs"
            >
              {userId ? "Your notes" : "Sign in"}
            </Link>
            <Link
              href="/notes/newNote"
              aria-label="Create a new note"
              className="group inline-flex size-11 items-center justify-center border border-border transition-colors hover:border-primary hover:bg-primary hover:text-primary-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary sm:w-auto sm:gap-2 sm:px-4"
            >
              <Plus aria-hidden="true" className="size-4 transition-transform duration-300 group-hover:rotate-90 motion-reduce:transition-none" />
              <span className="hidden font-mono text-[0.65rem] uppercase tracking-[0.2em] sm:inline">
                New note
              </span>
            </Link>
          </nav>
        </motion.header>

        <section className="pt-20 pb-24 sm:pt-28 sm:pb-32">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.08, ease: "easeOut" }}
            className="max-w-5xl pl-5 sm:pl-8"
          >
            <p className="font-mono text-[0.65rem] uppercase tracking-[0.35em] text-primary sm:text-xs">
              Notes / distilled
            </p>

            <h1 className="mt-7 font-heading text-[clamp(2.75rem,8vw,7rem)] leading-[0.86] tracking-[-0.065em] sm:text-[clamp(3.25rem,9vw,7rem)]">
              <span className="block">CAPTURE</span>{" "}
              <span className="block">THOUGHTS.</span>{" "}
              <span className="block text-muted-foreground">BEFORE THEY</span>{" "}
              <span className="block text-muted-foreground">DISAPPEAR.</span>
            </h1>

            <p className="mt-8 max-w-xl text-base leading-relaxed text-muted-foreground sm:mt-10 sm:text-lg">
              A minimal note space for clear thinking, quick capture, and
              uninterrupted focus—whether you want to stay local or sync your
              ideas across sessions.
            </p>

            <div className="mt-10 flex flex-col items-start gap-5 sm:mt-12 sm:flex-row sm:items-center sm:gap-8">
              <PrimaryLink href="/notes/newNote">
                {userId ? "New note" : "Start writing"}
              </PrimaryLink>
              <SecondaryLink
                href={userId ? `/notes/viewAll/${userId}` : "/auth/login"}
              >
                {userId ? "View your notes" : "Sign in to sync"}
              </SecondaryLink>
            </div>

            {!userId && (
              <p className="mt-5 font-mono text-[0.65rem] uppercase tracking-[0.16em] text-muted-foreground">
                No account required · Stored locally
              </p>
            )}
          </motion.div>
        </section>

        <div className="h-px bg-border" />

        <section className="py-20 sm:py-24">
          <div className="flex items-end justify-between gap-6">
            <div>
              <p className="font-mono text-[0.65rem] uppercase tracking-[0.35em] text-muted-foreground sm:text-xs">
                Monochrome / features
              </p>
              <h2 className="mt-4 max-w-xl font-heading text-3xl tracking-[-0.04em] sm:text-4xl">
                Everything you need. Nothing in the way.
              </h2>
            </div>
            <span aria-hidden="true" className="hidden font-mono text-xs text-muted-foreground sm:block">
              01—03
            </span>
          </div>

          <div className="mt-12 sm:mt-16">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              const isExpanded = expandedFeature === feature.id;

              return (
                <motion.article
                  key={feature.title}
                  id={feature.id}
                  layout={prefersReducedMotion ? false : "position"}
                  style={{ zIndex: index + 1 }}
                  initial={
                    prefersReducedMotion ? false : { opacity: 0, y: 24 }
                  }
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{
                    duration: 0.5,
                    delay: prefersReducedMotion ? 0 : index * 0.08,
                  }}
                  whileHover={prefersReducedMotion ? undefined : { y: -8 }}
                  className={`group relative scroll-mt-8 overflow-hidden border border-border bg-card/70 backdrop-blur-sm ${
                    index === 0 ? "" : "mt-4 sm:-mt-5"
                  } ${feature.offset}`}
                >
                  <div className="relative">
                    <div className="grid grid-cols-[44px_1fr_auto] gap-4 p-5 sm:grid-cols-[72px_1fr_auto] sm:gap-8 sm:p-8 lg:grid-cols-[72px_1fr_9rem_auto]">
                      <div className="flex items-start justify-center pt-1 sm:items-center sm:pt-0">
                        <Icon aria-hidden="true" className="size-5 text-primary sm:size-6" />
                      </div>

                      <div>
                        <h3 id={`${feature.id}-title`} className="font-mono text-sm uppercase tracking-[0.16em] sm:text-lg sm:tracking-[0.2em]">
                          {feature.title}
                        </h3>
                        <p className="mt-3 max-w-lg text-sm leading-relaxed text-muted-foreground sm:mt-4 sm:text-base">
                          {feature.description}
                        </p>
                        <span aria-hidden="true" className="mt-4 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-primary">
                          {isExpanded ? "Close details" : "Explore feature"}
                          <ChevronDown aria-hidden="true" className={`size-4 transition-transform duration-300 motion-reduce:transition-none ${isExpanded ? "rotate-180" : ""}`} />
                        </span>
                      </div>

                      <div className="hidden self-center lg:block">
                        <FeatureDiagram kind={feature.graphic} compact />
                      </div>

                      <div aria-hidden="true" className="font-mono text-xs text-muted-foreground transition-colors duration-300 group-hover:text-primary sm:text-lg">
                        {feature.number}
                      </div>
                    </div>
                    <button
                      type="button"
                      aria-expanded={isExpanded}
                      aria-controls={isExpanded ? `${feature.id}-details` : undefined}
                      aria-label={`${isExpanded ? "Close" : "Open"} details for ${feature.title}`}
                      onClick={() => setExpandedFeature(isExpanded ? null : feature.id)}
                      className="absolute inset-0 z-10 w-full cursor-pointer focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary"
                    />
                  </div>

                  <AnimatePresence initial={false}>
                    {isExpanded && (
                      <motion.div
                        id={`${feature.id}-details`}
                        role="region"
                        aria-labelledby={`${feature.id}-title`}
                        initial={prefersReducedMotion ? false : { height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={prefersReducedMotion ? { height: 0, opacity: 0, transition: { duration: 0 } } : { height: 0, opacity: 0 }}
                        transition={{ duration: prefersReducedMotion ? 0 : 0.35, ease: "easeOut" }}
                        className="overflow-hidden"
                      >
                        <div className="grid gap-8 border-t border-border p-5 sm:p-8 md:grid-cols-[1fr_1fr] md:items-center">
                          <div>
                            <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary">
                              Inside the experience / {feature.number}
                            </p>
                            <p className="mt-4 max-w-md text-base leading-relaxed text-muted-foreground">
                              {feature.detail}
                            </p>
                          </div>
                          <FeatureDiagram kind={feature.graphic} />
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <div className="absolute top-0 left-0 h-full w-1 origin-top scale-y-0 bg-primary transition-transform duration-300 group-hover:scale-y-100" />
                </motion.article>
              );
            })}
          </div>
        </section>
      </div>
    </main>
  );
}
