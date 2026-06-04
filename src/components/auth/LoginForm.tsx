"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { useRouter } from "next/navigation";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

type FormValues = {
  email: string;
  password: string;
};

export default function LoginForm() {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const { register, handleSubmit, formState } = useForm<FormValues>();

  async function onSubmit(data: FormValues) {
    setError(null);
    try {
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
    } catch (err: any) {
      setError(err?.message || "An error occurred");
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="grid gap-6">
      <div>
        <label className="sr-only">Email</label>
        <Input
          {...register("email", { required: true })}
          type="email"
          placeholder="you@example.com"
        />
      </div>

      <div>
        <label className="sr-only">Password</label>
        <Input
          {...register("password", { required: true })}
          type="password"
          placeholder="Your password"
        />
      </div>

      {error && <div className="text-destructive">{error}</div>}

      <div className="flex items-center gap-4">
        <Button type="submit" disabled={formState.isSubmitting}>
          {formState.isSubmitting ? "Signing in..." : "Sign in"}
        </Button>
        <span className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
          Remember me disabled
        </span>
      </div>
    </form>
  );
}
