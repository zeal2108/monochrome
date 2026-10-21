"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { useRouter } from "next/navigation";

import { authClient } from "@/lib/auth-client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

type FormValues = {
  username: string;
  email: string;
  password: string;
};

export default function RegisterForm() {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const { register, handleSubmit, formState } = useForm<FormValues>();

  async function onSubmit(data: FormValues) {
    setError(null);
    try {
      const result = await authClient.signUp.email({
        name: data.username,
        email: data.email,
        password: data.password,
      });

      if (result.error) {
        throw new Error(result.error.message || "Registration failed");
      }

      router.push("/notes");

      /*
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        throw new Error(body?.error?.message || "Registration failed");
      }

      router.push("/notes");
      */
    } catch (err: any) {
      setError(err?.message || "An error occurred");
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="grid gap-6">
      <div>
        <label className="sr-only">Username</label>
        <Input
          {...register("username", { required: true })}
          placeholder="Username"
        />
      </div>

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
          {...register("password", { required: true, minLength: 6 })}
          type="password"
          placeholder="Choose a password"
        />
      </div>

      {error && <div className="text-destructive">{error}</div>}

      <div className="flex items-center gap-4">
        <Button type="submit" disabled={formState.isSubmitting}>
          {formState.isSubmitting ? "Creating..." : "Create account"}
        </Button>
        <span className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
          No verification required
        </span>
      </div>
    </form>
  );
}
