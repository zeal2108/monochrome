import RegisterForm from "@/components/auth/RegisterForm";

export default function RegisterPage() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <div className="relative mx-auto max-w-3xl px-8 py-24">
        <header className="mb-12">
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-brand-periwinkle">
            AUTH / REGISTER
          </p>

          <h1 className="mt-4 font-display text-4xl font-semibold tracking-tight md:text-5xl">
            Create an account
          </h1>

          <p className="mt-4 max-w-lg text-muted-foreground">
            Join and start capturing notes.
          </p>
        </header>

        <RegisterForm />
      </div>
    </main>
  );
}
