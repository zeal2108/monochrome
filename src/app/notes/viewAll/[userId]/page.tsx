import UserNotesClient from "@/components/notes/UserNotesClient";

export default async function UserNotesPage({
  params,
}: {
  params: Promise<{ userId: string }>;
}) {
  const { userId } = await params;

  return (
    <main className="min-h-screen bg-background text-foreground">
      <div className="relative mx-auto max-w-4xl px-8 py-24">
        <header className="mb-20">
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-brand-periwinkle">
            NOTES / USER
          </p>

          <h1 className="mt-4 font-display text-5xl font-semibold tracking-tight md:text-7xl">
            User Notes
          </h1>

          <p className="mt-4 max-w-lg text-muted-foreground">
            Notes created by this user.
          </p>
        </header>

        {/* Render client component */}
        <UserNotesClient userId={userId} />
      </div>
    </main>
  );
}
