import NotesList from "@/components/notes/NotesList";

export default function NotesPage() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <div className="relative mx-auto max-w-4xl px-8 py-24">
        <header className="mb-20">
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-brand-periwinkle">
            NOTES / LOCAL
          </p>

          <h1 className="mt-4 font-display text-5xl font-semibold tracking-tight md:text-7xl">
            Your Local Notes
          </h1>

          <p className="mt-4 max-w-lg text-muted-foreground">
            Notes stored in this browser.
          </p>
        </header>

        <NotesList />
      </div>
    </main>
  );
}
