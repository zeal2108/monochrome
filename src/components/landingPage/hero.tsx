"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Focus, List, Plus, Zap } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

const features = [
  {
    icon: Focus,
    title: "Distraction Free",
    description:
      "A calm writing space designed to keep your attention where it belongs.",
    number: "01",
  },
  {
    icon: List,
    title: "Organized Simply",
    description:
      "Capture ideas quickly and structure them naturally over time.",
    number: "02",
  },
  {
    icon: Zap,
    title: "Fast By Nature",
    description:
      "Instant note creation, search, and navigation without friction.",
    number: "03",
  },
];

export default function LandingPage() {
  return (
    <main className="relative min-h-screen w-full overflow-hidden bg-background text-foreground">
      {/* Horizontal Light Leak */}
      <div className="pointer-events-none absolute inset-0">
        <div
          className="
          pointer-events-none
          absolute
          top-0
          right-0
          h-full
          w-[50vw]
          bg-linear-to-l
          from-brand-periwinkle/8
          via-brand-periwinkle/4
          to-transparent
          blur-3xl
        "
        />
      </div>

      <div className="relative mx-auto max-w-6xl px-8 py-12">
        {/* Header */}
        <header className="relative flex items-center justify-between gap-5">
          <motion.div
            initial={{
              opacity: 1,
              width: 344,
              x: 2,
            }}
            animate={{
              width: 0,
            }}
            transition={{
              duration: 1,
            }}
            className="absolute h-12 bg-background"
          ></motion.div>
          <div className="font-heading text-2xl tracking-[0.35em] border-l border-primary px-2 py-2">
            MONOCHROME
          </div>
          <div className="flex justify-center">
            <Plus />
          </div>
        </header>
        {/* Hero */}
        <section className="pt-24 pb-24">
          <div className="max-w-4xl select-none">
            <p className="font-mono text-xs uppercase tracking-[0.35em] text-primary  ">
              NOTES / DISTILLED
            </p>

            <h1 className="mt-8 font-sans text-6xl leading-none tracking-tighter md:text-8xl select-none">
              CAPTURE
              <br />
              THOUGHTS.
              <br />
              <span className="text-muted-foreground">
                BEFORE THEY DISAPPEAR.
              </span>
            </h1>

            <p className="mt-10 max-w-xl font-sans text-lg leading-relaxed text-muted-foreground">
              Monochrome is a minimal note space for clear thinking, quick
              capture, and uninterrupted focus.
            </p>

            <Button
              asChild
              size="lg"
              className="
                mt-12
                rounded-none
                bg-transparent
                px-30
                py-8
                transition-colors
                duration-500
                text-foreground
                hover:bg-primary
                hover:text-background
                relative
              "
            >
              <div className="group relative w-fit">
                <Link
                  href="/notes/newNote"
                  className="absolute inset-0 text-lg text-center py-5"
                >
                  START NOW
                </Link>
                <span className="pointer-events-none absolute top-0 left-0 w-3 h-3 transition-all duration-500 group-hover:h-full group-hover:w-full border-t-2 border-l-2 border-primary" />
                <span className="pointer-events-none absolute top-0 right-0 w-3 h-3 transition-all duration-500 group-hover:h-full group-hover:w-full border-t-2 border-r-2 border-primary" />
                <span className="pointer-events-none absolute bottom-0 right-0 w-3 h-3 transition-all duration-500 group-hover:h-full group-hover:w-full  border-b-2 border-r-2 border-primary" />
                <span className="pointer-events-none absolute bottom-0 left-0 w-3 h-3 transition-all duration-500 group-hover:h-full group-hover:w-full  border-b-2 border-l-2 border-primary" />
              </div>
            </Button>
          </div>
        </section>

        <Separator className="bg-primary" />

        {/* Features */}
        <section className="relative mx-auto my-10 max-w-full p-20">
          <div className="absolute inset-0 ">
            <p className="font-mono text-xs uppercase tracking-[0.35em] text-muted-foreground">
              MONOCHROME / FEATURES
            </p>
          </div>
          <div className="perspective-1000">
            {features.map((feature, index) => {
              const Icon = feature.icon;

              return (
                <motion.div
                  key={feature.title}
                  style={{
                    transformStyle: "preserve-3d",
                    perspective: "1000px",
                    marginTop: index === 0 ? 0 : "-30px",
                    translateX: index * 40,
                    zIndex: index + 1,
                  }}
                  initial={{
                    opacity: 0,
                    y: 30,
                    // rotateX: -12,
                    // rotateY: 12,
                    // scale: 1.02,
                  }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.08,
                  }}
                  whileHover={{
                    x: 8,
                    y: -20,
                    // rotateX: -12,
                    // rotateY: 12,
                    // scale: 1.02,
                  }}
                  className="
                    group
                    relative
                    overflow-hidden
                    border
                    border-border
                    bg-card/10
                    backdrop-blur-sm
                   
                  "
                >
                  <div className="grid grid-cols-[80px_1fr_auto] gap-8 p-8">
                    <div className="flex items-center justify-center">
                      <Icon className="h-6 w-6 text-primary" />
                    </div>

                    <div>
                      <h3 className="font-mono text-lg uppercase tracking-[0.2em]">
                        {feature.title}
                      </h3>

                      <p className="font-sans mt-4 max-w-lg text-muted-foreground">
                        {feature.description}
                      </p>
                    </div>

                    <div className="font-mono text-lg text-muted-foreground group-hover:text-primary transition-all duration-500">
                      {feature.number}
                    </div>
                  </div>

                  <div
                    className="
                      absolute
                      left-0
                      top-0
                      h-full
                      w-1
                      scale-y-0
                      bg-primary
                      transition-transform
                      duration-300
                      group-hover:scale-y-100
                    "
                  />
                </motion.div>
              );
            })}
          </div>
        </section>
      </div>
    </main>
  );
}
