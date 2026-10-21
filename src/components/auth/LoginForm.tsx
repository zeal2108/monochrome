"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { authClient } from "@/lib/auth-client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

type FormValues = {
  email: string;
  password: string;
};

export default function LoginForm() {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [isGoogleSubmitting, setIsGoogleSubmitting] = useState(false);
  const { register, handleSubmit, formState } = useForm<FormValues>();

  async function signInWithGoogle() {
    setError(null);
    setIsGoogleSubmitting(true);

    try {
      const result = await authClient.signIn.social({
        provider: "google",
        callbackURL: "/notes",
      });

      if (result.error) {
        throw new Error(result.error.message || "Google sign-in failed");
      }
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Google sign-in failed");
      setIsGoogleSubmitting(false);
    }
  }

  async function onSubmit(data: FormValues) {
    setError(null);
    try {
      const result = await authClient.signIn.email({
        email: data.email,
        password: data.password,
        rememberMe: false,
      });

      if (result.error) {
        throw new Error(result.error.message || "Login failed");
      }

      router.push("/notes");

      /*
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        throw new Error(body?.error?.message || "Login failed");
      }

      router.push("/notes");
      */
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "An error occurred");
    }
  }

  return (
    <div>
      <Button
        type="button"
        variant="outline"
        onClick={signInWithGoogle}
        disabled={isGoogleSubmitting || formState.isSubmitting}
        className="h-14 w-full justify-between border-border px-5"
      >
        <span className="flex items-center gap-3">
          <span className="flex size-6 items-center justify-center border border-border font-sans text-xs font-bold normal-case tracking-normal">
            G
          </span>
          {isGoogleSubmitting ? "Connecting..." : "Continue with Google"}
        </span>
        <ArrowRight className="size-4" />
      </Button>

      <div className="my-8 flex items-center gap-4">
        <div className="h-px flex-1 bg-border" />
        <span className="font-mono text-[0.6rem] uppercase tracking-[0.2em] text-muted-foreground">
          Or with email
        </span>
        <div className="h-px flex-1 bg-border" />
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="grid gap-7">
        <div>
          <label
            htmlFor="login-email"
            className="font-mono text-[0.65rem] uppercase tracking-[0.2em] text-muted-foreground"
          >
            Email
          </label>
        <Input
          id="login-email"
          {...register("email", { required: true })}
          type="email"
          placeholder="you@example.com"
          autoComplete="email"
          className="mt-2 h-12"
        />
        </div>

        <div>
          <label
            htmlFor="login-password"
            className="font-mono text-[0.65rem] uppercase tracking-[0.2em] text-muted-foreground"
          >
            Password
          </label>
        <Input
          id="login-password"
          {...register("password", { required: true })}
          type="password"
          placeholder="Your password"
          autoComplete="current-password"
          className="mt-2 h-12"
        />
        </div>

        {error && (
          <div
            role="alert"
            className="border-l-2 border-destructive bg-destructive/10 px-4 py-3 text-sm text-destructive"
          >
            {error}
          </div>
        )}

        <Button
          type="submit"
          disabled={formState.isSubmitting || isGoogleSubmitting}
          className="h-14 w-full justify-between px-5"
        >
          <span>{formState.isSubmitting ? "Signing in..." : "Sign in"}</span>
          <ArrowRight className="size-4 transition-transform group-hover/button:translate-x-1" />
        </Button>

        <p className="text-center text-sm text-muted-foreground">
          New here?{" "}
          <Link
            href="/auth/register"
            className="font-mono text-xs uppercase tracking-[0.16em] text-foreground underline decoration-border underline-offset-4 transition-colors hover:decoration-primary"
          >
            Create account
          </Link>
        </p>
      </form>
    </div>
  );
}
