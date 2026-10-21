import NoteCardClient from "@/components/notes/NoteCardClient";

type Props = {
  params: Promise<{ noteId: string }>;
};

export default async function Page({ params }: Props) {
  const { noteId } = await params;

  const res = await fetch(
    `${process.env.NEXTAUTH_URL ?? "http://localhost:3000"}/api/notes/${noteId}`,
    { cache: "no-store" },
  );

  if (!res.ok) {
    return (
      <main className="min-h-screen bg-background text-foreground">
        <div className="relative mx-auto max-w-4xl px-8 py-24">
          <div className="rounded-xl border border-destructive/20 bg-destructive/5 px-4 py-3 text-sm text-destructive">
            Failed to fetch note (network error)
          </div>
        </div>
      </main>
    );
  }

  const json = await res.json();

  if (!json || !json.success) {
    return (
      <main className="min-h-screen bg-background text-foreground">
        <div className="relative mx-auto max-w-4xl px-8 py-24">
          <div className="rounded-xl border border-border/20 bg-card/5 px-6 py-10 text-center text-sm text-muted-foreground">
            Note not found
          </div>
        </div>
      </main>
    );
  }

  const note = json.data;

  return (
    <main className="min-h-screen bg-background text-foreground">
      <div className="relative mx-auto max-w-4xl px-8 py-24">
        <header className="mb-12">
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-brand-periwinkle">
            NOTES / VIEW
          </p>
          <h1 className="mt-4 font-display text-4xl font-semibold tracking-tight md:text-5xl">
            {note.title}
          </h1>
          <p className="mt-4 max-w-lg text-muted-foreground">
            Viewing a single note.
          </p>
        </header>

        <NoteCardClient note={note} />
      </div>
    </main>
  );
}
