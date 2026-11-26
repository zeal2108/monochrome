import { headers } from "next/headers";
import { redirect } from "next/navigation";
import Link from "next/link";
import { auth } from "@/lib/auth";
import { Button } from "@/components/ui/button";
import CloudNotesList from "@/components/notes/CloudNotesList";

export default async function CloudNotesPage() {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) redirect("/auth/login");

  return (
    <main data-ui="tactile" className="min-h-screen">
      <div className="mx-auto max-w-4xl px-4 py-12 sm:px-8 sm:py-20">
        <header className="mb-12">
          <p className="font-mono text-xs uppercase tracking-widest text-ui-text-muted">
            NOTES / CLOUD
          </p>
          <h1 className="mt-4 font-heading text-4xl font-semibold">
            Your cloud notes
          </h1>
          <p className="mt-4 text-ui-text-muted">
            Notes saved to your account and available when you sign in.
          </p>
        </header>

        <nav
          aria-label="Note storage"
          className="mb-8 flex gap-2 border-b border-ui-line pb-6"
        >
          <Button asChild variant="outline">
            <Link href="/notes">Local</Link>
          </Button>
          <Button asChild variant="outline">
            <Link href="/notes/cloud" aria-current="page">Cloud</Link>
          </Button>
        </nav>

        <CloudNotesList />
      </div>
    </main>
  );
}
