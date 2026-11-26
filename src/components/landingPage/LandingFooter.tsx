import Link from "next/link";

import LandingPrimaryLink from "@/components/landingPage/LandingPrimaryLink";

export default function LandingFooter({ isSignedIn }: { isSignedIn: boolean }) {
  return (
    <footer className="w-full border-t border-border bg-card/50 text-foreground">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid gap-8 py-16 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-end sm:gap-12 sm:py-20">
          <div>
            <h2 className="max-w-xl font-heading text-4xl leading-[1.05] tracking-[-0.05em] sm:text-5xl">
              The next note starts here.
            </h2>
            <p className="mt-5 max-w-md text-base leading-relaxed text-muted-foreground">
              Open the editor and save locally in this browser.
            </p>
          </div>
          <LandingPrimaryLink href="/notes/newNote">
            {isSignedIn ? "New note" : "Start writing"}
          </LandingPrimaryLink>
        </div>

        <div className="border-t border-border py-8 sm:py-10">
          <nav aria-label="Sitemap" className="grid gap-4 sm:grid-cols-[1fr_2fr] sm:gap-8">
            <span className="pt-3 font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground">Sitemap</span>
            <div className="grid grid-cols-2 gap-x-8 sm:grid-cols-3">
              <Link href="/notes" className="flex min-h-11 w-fit items-center text-sm text-foreground underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary">
                Local notes
              </Link>
              <Link href="/notes/cloud" className="flex min-h-11 w-fit items-center text-sm text-foreground underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary">
                Cloud notes
              </Link>
              {!isSignedIn && (
                <Link href="/auth/login" className="flex min-h-11 w-fit items-center text-sm text-foreground underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary">
                  Sign in
                </Link>
              )}
            </div>
          </nav>
        </div>

        <div aria-hidden="true" className="overflow-hidden border-b border-border pb-3">
          <div className="whitespace-nowrap font-heading py-2 pl-3 text-[clamp(2.8rem,14vw,10rem)] leading-none tracking-[-0.085em] text-foreground border-primary border-l">
            MONOCHROME
          </div>
        </div>
      </div>
    </footer>
  );
}
