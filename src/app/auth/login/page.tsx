import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";

import LoginForm from "@/components/auth/LoginForm";
import AnimatedBrandLogo from "@/components/shared/AnimatedBrandLogo";
import EditorialBackdrop from "@/components/shared/EditorialBackdrop";

export default function LoginPage() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-background text-foreground">
      <EditorialBackdrop />

      <div className="relative mx-auto max-w-6xl px-5 py-8 sm:px-8 sm:py-12">
        <header className="flex items-center justify-between gap-5">
          <AnimatedBrandLogo />
          <Link
            href="/"
            className="group inline-flex items-center gap-2 font-mono text-[0.65rem] uppercase tracking-[0.2em] text-muted-foreground transition-colors hover:text-foreground sm:text-xs"
          >
            <ArrowLeft className="size-3.5 transition-transform group-hover:-translate-x-1" />
            Back home
          </Link>
        </header>

        <div className="mt-8 h-px bg-border" />

        <section className="grid min-h-[calc(100vh-10rem)] items-center gap-16 py-16 lg:grid-cols-[1fr_minmax(24rem,28rem)] lg:gap-24 lg:py-20">
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
            <p className="font-mono text-[0.65rem] uppercase tracking-[0.35em] text-primary sm:text-xs">
              Auth / 01
            </p>
            <h1 className="mt-7 font-heading text-[clamp(3.5rem,8vw,6.5rem)] leading-[0.86] tracking-[-0.065em]">
              <span className="block">WELCOME</span>
              <span className="block text-muted-foreground">BACK.</span>
            </h1>
            <p className="mt-8 max-w-md text-base leading-relaxed text-muted-foreground sm:text-lg">
              Your notes are waiting. Sign in to continue writing and keep your
              ideas available across sessions.
            </p>

            <Link
              href="/notes/newNote"
              className="group mt-10 inline-flex min-h-12 items-center gap-3 border-b border-border font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground transition-colors hover:border-primary hover:text-foreground"
            >
              Continue as guest
              <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-1" />
            </Link>
            <p className="mt-3 font-mono text-[0.65rem] uppercase tracking-[0.14em] text-muted-foreground/60">
              No account required · Stored locally
            </p>
          </div>

          <div className="animate-in fade-in slide-in-from-bottom-4 border border-border bg-card/70 backdrop-blur-sm duration-700">
            <div className="flex items-center justify-between border-b border-border px-5 py-4 font-mono text-[0.65rem] uppercase tracking-[0.2em] text-muted-foreground">
              <span>Account access</span>
              <span>Secure session</span>
            </div>
            <div className="p-5 sm:p-8">
              <LoginForm />
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
