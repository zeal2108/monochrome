import LoginForm from "@/components/auth/LoginForm";

export default function LoginPage() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <div className="relative mx-auto max-w-3xl px-8 py-24">
        <header className="mb-12">
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-brand-periwinkle">
            AUTH / LOGIN
          </p>

          <h1 className="mt-4 font-display text-4xl font-semibold tracking-tight md:text-5xl">
            Welcome back
          </h1>

          <p className="mt-4 max-w-lg text-muted-foreground">
            Sign in to continue capturing notes.
          </p>
        </header>

        <LoginForm />
      </div>
    </main>
  );
}
