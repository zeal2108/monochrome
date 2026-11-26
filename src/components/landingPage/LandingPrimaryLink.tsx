import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";

export default function LandingPrimaryLink({
  href,
  children,
}: {
  href: string;
  children: ReactNode;
}) {
  const cornerClass =
    "pointer-events-none absolute z-20 h-3 w-3 border-primary transition-all duration-500 group-hover:h-full group-hover:w-full motion-reduce:transition-none";

  return (
    <Link
      href={href}
      className="group relative inline-flex min-h-14 w-full items-center justify-center overflow-hidden px-6 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-foreground outline-none transition-colors duration-200 hover:text-primary-foreground active:translate-y-px focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-4 focus-visible:ring-offset-background motion-reduce:transform-none sm:w-auto sm:min-w-56 sm:px-8"
    >
      <span className="absolute inset-0 origin-left scale-x-0 bg-primary transition-transform duration-500 ease-out group-hover:scale-x-100 motion-reduce:transition-none" />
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
