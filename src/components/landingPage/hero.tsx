"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { ArrowRight, Focus, List, Plus, Zap } from "lucide-react";

import FeatureCard, { type FeatureCardContent } from "@/components/landingPage/FeatureCard";
import LandingPrimaryLink from "@/components/landingPage/LandingPrimaryLink";
import AnimatedBrandLogo from "@/components/shared/AnimatedBrandLogo";
import EditorialBackdrop from "@/components/shared/EditorialBackdrop";

const features: FeatureCardContent[] = [
  {
    id: "feature-focus",
    icon: Focus,
    title: "Write without clutter",
    description: "A title and a Markdown field keep the writing screen focused.",
    detail: "Open a blank editor and write in Markdown. The title, content field, and save action stay close to the page.",
    visual: "focus",
    number: "01",
    offset: "lg:mr-16",
  },
  {
    id: "feature-organize",
    icon: List,
    title: "See your local notes",
    description: "Return to notes saved in this browser from one library.",
    detail: "Your local notes appear together in a list. Open one to keep writing or start a new note from the same screen.",
    visual: "library",
    number: "02",
    offset: "lg:mx-8",
  },
  {
    id: "feature-speed",
    icon: Zap,
    title: "Start in one step",
    description: "Open a new note directly from the home page or library.",
    detail: "Choose New note, write your text, and save it in this browser. You can start without creating an account.",
    visual: "capture",
    number: "03",
    offset: "lg:ml-16",
  },
];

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

function NoteEditorPreview() {
  return (
    <div aria-hidden="true" className="w-full border border-border bg-card">
      <div className="flex h-10 items-center justify-between border-b border-border bg-background/80 px-4 font-mono text-[0.65rem] uppercase tracking-[0.14em] text-muted-foreground sm:h-12 sm:px-5">
        <span>Notes / New</span>
        <span className="flex items-center gap-2"><span className="size-1.5 bg-primary" />Local</span>
      </div>
      <div className="space-y-3 p-4 sm:space-y-5 sm:p-6">
        <div>
          <div className="mb-2 font-mono text-[0.65rem] uppercase tracking-[0.12em] text-foreground">Title</div>
          <div className="flex h-10 items-center border border-border bg-background px-3 text-xs text-muted-foreground sm:h-11 sm:text-sm">Add a title</div>
        </div>
        <div>
          <div className="mb-2 flex items-center justify-between font-mono text-[0.65rem] uppercase tracking-[0.12em]">
            <span className="text-foreground">Content</span>
            <span className="text-muted-foreground">0 chars</span>
          </div>
          <div className="h-14 border border-border bg-background p-3 text-xs text-muted-foreground sm:h-36 sm:text-sm">Start writing...</div>
          <div className="mt-2 text-xs text-muted-foreground">Markdown supported.</div>
        </div>
        <div className="hidden items-center justify-between gap-3 border-t border-border pt-4 sm:flex">
          <span className="font-mono text-[0.6rem] uppercase tracking-[0.1em] text-muted-foreground sm:text-[0.65rem]">Stored in this browser</span>
          <span className="shrink-0 bg-primary px-3 py-2 font-mono text-[0.6rem] font-semibold uppercase tracking-[0.1em] text-primary-foreground sm:px-4 sm:text-[0.65rem]">Save locally</span>
        </div>
      </div>
    </div>
  );
}

export default function LandingPage({ userId }: { userId: string | null }) {
  const prefersReducedMotion = useReducedMotion();
  const [expandedFeature, setExpandedFeature] = useState<string | null>(null);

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
              href="/notes"
              className="inline-flex min-h-11 items-center font-mono text-[0.65rem] uppercase tracking-[0.2em] text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary sm:text-xs"
            >
              Local notes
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

        <section className="grid min-h-[calc(100svh-6rem)] items-center gap-6 pt-8 pb-8 sm:min-h-[calc(100svh-7rem)] sm:gap-12 sm:pt-16 sm:pb-20 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-14">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.08, ease: "easeOut" }}
            className="min-w-0"
          >
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-primary">
              Monochrome/Notes
            </p>

            <h1 className="mt-6 max-w-[13ch] font-heading text-[clamp(2.5rem,8vw,5.5rem)] leading-[0.94] tracking-[-0.055em] sm:mt-8 sm:max-w-[11ch] lg:text-[clamp(3.4rem,5vw,5.5rem)]">
              CAPTURE THOUGHTS<span className="text-primary">.</span>{" "}
              <span className="text-muted-foreground">BEFORE THEY DISAPPEAR.</span>
            </h1>

            <p className="mt-6 max-w-lg text-base leading-relaxed text-muted-foreground sm:mt-8 sm:text-lg">
              Write Markdown notes in a focused editor. Save them in this browser{userId ? ", or create cloud notes in your account." : " without an account. Sign in to create cloud notes."}
            </p>

            <div className="mt-7 flex flex-col items-start gap-3 sm:mt-9 sm:flex-row sm:items-center sm:gap-7">
              <LandingPrimaryLink href="/notes/newNote">
                {userId ? "New note" : "Start writing"}
              </LandingPrimaryLink>
              <div className="hidden sm:block">
                <SecondaryLink href="/notes">View local notes</SecondaryLink>
              </div>
            </div>

          </motion.div>
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
            className="min-w-0 border-l border-border/70 pl-3 sm:pl-5 lg:pl-6"
          >
            <NoteEditorPreview />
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
                From first line to saved note.
              </h2>
            </div>
            <span aria-hidden="true" className="hidden font-mono text-xs text-muted-foreground sm:block">
              01—03
            </span>
          </div>

          <div className="mt-12 sm:mt-16">
            {features.map((feature, index) => (
              <FeatureCard
                key={feature.id}
                feature={feature}
                index={index}
                isExpanded={expandedFeature === feature.id}
                onToggle={() => setExpandedFeature(expandedFeature === feature.id ? null : feature.id)}
              />
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
