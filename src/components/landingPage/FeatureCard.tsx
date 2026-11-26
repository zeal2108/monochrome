"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ChevronDown, type LucideIcon } from "lucide-react";

import FeatureVisual, { type FeatureVisualKind } from "@/components/landingPage/FeatureVisual";
import { cn } from "@/lib/utils";

export type FeatureCardContent = {
  id: string;
  icon: LucideIcon;
  title: string;
  description: string;
  detail: string;
  visual: FeatureVisualKind;
  number: string;
  offset: string;
};

export default function FeatureCard({
  feature,
  index,
  isExpanded,
  onToggle,
}: {
  feature: FeatureCardContent;
  index: number;
  isExpanded: boolean;
  onToggle: () => void;
}) {
  const prefersReducedMotion = useReducedMotion();
  const Icon = feature.icon;

  return (
    <article
      id={feature.id}
      style={{ zIndex: index + 1 }}
      className={cn(
        "group relative border border-border bg-card/90 transition-transform duration-150 ease-out hover:-translate-y-0.5 focus-within:-translate-y-0.5 motion-reduce:transform-none motion-reduce:transition-none",
        index === 0 ? "" : "mt-4 sm:-mt-4",
        feature.offset,
      )}
    >
      <div className="relative">
        <div className="grid grid-cols-[24px_minmax(0,1fr)_auto] gap-x-4 gap-y-5 p-5 sm:grid-cols-[48px_minmax(0,1fr)_11rem_auto] sm:gap-x-6 sm:p-7">
          <Icon aria-hidden="true" className="col-start-1 row-start-1 size-5 text-primary sm:mt-1" />

          <div className="col-start-2 row-start-1 min-w-0">
            <h3 id={`${feature.id}-title`} className="font-mono text-sm uppercase tracking-[0.12em] sm:text-base">
              {feature.title}
            </h3>
            <p className="mt-2 max-w-lg text-sm leading-relaxed text-muted-foreground sm:text-base">
              {feature.description}
            </p>
            <span aria-hidden="true" className="mt-3 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.12em] text-primary">
              {isExpanded ? "Close details" : "View details"}
              <ChevronDown className={cn("size-4 transition-transform duration-200 motion-reduce:transition-none", isExpanded && "rotate-180")} />
            </span>
          </div>

          <div className="col-span-3 row-start-2 sm:col-span-1 sm:col-start-3 sm:row-start-1 sm:self-center">
            <FeatureVisual kind={feature.visual} />
          </div>

          <span aria-hidden="true" className="col-start-3 row-start-1 font-mono text-xs text-muted-foreground sm:col-start-4 sm:text-base">
            {feature.number}
          </span>
        </div>
        <button
          type="button"
          aria-expanded={isExpanded}
          aria-controls={isExpanded ? `${feature.id}-details` : undefined}
          aria-label={`${isExpanded ? "Close" : "Open"} details for ${feature.title}`}
          onClick={onToggle}
          className="absolute inset-0 w-full cursor-pointer focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary"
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
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.28, ease: "easeOut" }}
            className="overflow-hidden"
          >
            <div className="grid gap-6 border-t border-border p-5 sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] sm:items-center sm:p-7">
              <p className="max-w-md text-base leading-relaxed text-muted-foreground">{feature.detail}</p>
              <FeatureVisual kind={feature.visual} expanded />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div aria-hidden="true" className={cn("absolute top-0 left-0 h-full w-0.5 bg-primary transition-opacity duration-150", isExpanded ? "opacity-100" : "opacity-0 group-hover:opacity-100 group-focus-within:opacity-100")} />
    </article>
  );
}
