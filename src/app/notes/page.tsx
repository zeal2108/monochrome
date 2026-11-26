import Link from "next/link";

import { Button } from "@/components/ui/button";
import NotesList from "@/components/notes/NotesList";
import { Plus } from "lucide-react";

export default function NotesPage() {
  return (
    <main data-ui="tactile" className="min-h-screen">
      <div className="mx-auto max-w-4xl px-4 py-12 sm:px-8 sm:py-20">
        <header className="mb-16 flex justify-between items-center">
          <div>
            <p className="font-mono text-xs font-medium leading-[1.3] tracking-[0.1em] text-ui-text-muted uppercase">
             NOTES / LOCAL
            </p>

            <h1 className="mt-4 font-heading text-[2rem] font-semibold leading-[1.1] tracking-[-0.025em] sm:text-[2.5rem]">
              Local notes
            </h1>

            <p className="mt-4 max-w-lg text-ui-text-muted">
              These notes stay in this browser and may be visible to anyone using this browser profile.
            </p>
          </div>
          <Button asChild>
          <Link href="/notes/newNote">
            <Plus aria-hidden="true" /> New note
          </Link>
        </Button> 
        </header>

        <nav
          aria-label="Note storage"
          className="mb-8 flex gap-2 border-b border-ui-line pb-6"
        >
          <Button asChild variant="outline">
            <Link href="/notes" aria-current="page">Local</Link>
          </Button>
          <Button asChild variant="outline">
            <Link href="/notes/cloud">Cloud</Link>
          </Button>
        </nav>
        <NotesList />
      </div>
    </main>
  );
}
