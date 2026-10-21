"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";

import { cn } from "@/lib/utils";

export default function AnimatedBrandLogo({
  className,
}: {
  className?: string;
}) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <Link
      href="/"
      className={cn(
        "relative overflow-hidden border-l border-primary py-2 pl-3 font-heading text-base tracking-[0.27em] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary sm:text-xl sm:tracking-[0.35em]",
        className,
      )}
    >
      <span className="relative z-10">MONOCHROME</span>
      <motion.span
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 left-3 z-20 origin-right bg-background"
        initial={prefersReducedMotion ? false : { scaleX: 1 }}
        animate={{ scaleX: 0 }}
        transition={{
          duration: prefersReducedMotion ? 0 : 0.9,
          delay: prefersReducedMotion ? 0 : 0.15,
          ease: [0.65, 0, 0.35, 1],
        }}
      />
    </Link>
  );
}
