"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { noteInputSchema } from "@/services/notes/cloud.note.validation";
import type { CloudNote } from "@/services/notes/note.types";

export default function CloudNoteEditor({ noteId }: { noteId?: string }) {
  const router = useRouter();
  const [note, setNote] = useState<CloudNote | null>(null);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(Boolean(noteId));
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [conflict, setConflict] = useState(false);

  const load = useCallback(async (announce = false) => {
    if (!noteId) return;

    setLoading(true);
    setError("");

    try {
      const response = await fetch(`/api/notes/${encodeURIComponent(noteId)}`, {
        cache: "no-store",
      });
      const json = await response.json();

      if (!response.ok || !json.success) {
        throw new Error(json.error?.message || "Could not load note");
      }

      setNote(json.data);
      setTitle(json.data.title);
      setContent(json.data.content);
      setConflict(false);

      if (announce) {
        toast.info("Latest version loaded", {
          description: "The editor now shows the current cloud note.",
        });
      }
    } catch (cause) {
      const message = cause instanceof Error ? cause.message : "Could not load note";
      setError(message);
      toast.error("Cloud note could not be loaded", { description: message });
    } finally {
      setLoading(false);
    }
  }, [noteId]);

  useEffect(() => {
    queueMicrotask(() => void load());
  }, [load]);

  async function save(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    const parsed = noteInputSchema.safeParse({ title, content });
    if (!parsed.success) {
      toast.error(parsed.error.issues[0]?.message ?? "Invalid note");
      return;
    }

    setBusy(true);

    try {
      const response = await fetch(
        noteId ? `/api/notes/${encodeURIComponent(noteId)}` : "/api/notes",
        {
          method: noteId ? "PUT" : "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            ...parsed.data,
            ...(noteId ? { expectedRevision: note?.revision } : {}),
          }),
        },
      );
      const json = await response.json();

      if (response.status === 409) setConflict(true);
      if (!response.ok || !json.success) {
        throw new Error(json.error?.message || "Could not save note");
      }

      setNote(json.data);
      setConflict(false);
      toast.success(noteId ? "Changes saved to cloud" : "Cloud note created");

      if (!noteId) router.push(`/notes/cloud/${json.data._id}`);
    } catch (cause) {
      toast.error("Cloud note could not be saved", {
        description: cause instanceof Error ? cause.message : "Could not save note",
      });
    } finally {
      setBusy(false);
    }
  }

  async function remove() {
    if (!noteId || !note) return;

    setBusy(true);
    setError("");

    try {
      const response = await fetch(`/api/notes/${encodeURIComponent(noteId)}`, {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ expectedRevision: note.revision }),
      });
      const json = await response.json();

      if (response.status === 409) setConflict(true);
      if (!response.ok || !json.success) {
        throw new Error(json.error?.message || "Could not delete note");
      }

      toast.success("Cloud note deleted");
      router.push("/notes/cloud");
    } catch (cause) {
      toast.error("Cloud note could not be deleted", {
        description: cause instanceof Error ? cause.message : "Could not delete note",
      });
    } finally {
      setBusy(false);
    }
  }

  function confirmRemove() {
    toast.warning("Delete this cloud note?", {
      id: `delete-cloud-note-${noteId}`,
      description: "This permanently removes the note from your account.",
      duration: Infinity,
      action: {
        label: "Delete note",
        onClick: () => {
          void remove();
        },
      },
      cancel: { label: "Keep note", onClick: () => {} },
    });
  }

  return (
    <main data-ui="tactile" className="min-h-screen">
      <div className="mx-auto max-w-4xl px-4 py-12 sm:px-8 sm:py-20">
        <header className="mb-12">
          <p className="font-mono text-xs uppercase tracking-widest text-ui-text-muted">
            NOTES / CLOUD
          </p>
          <h1 className="mt-4 font-heading text-4xl font-semibold">
            {noteId ? "Edit cloud note" : "New cloud note"}
          </h1>
          <p className="mt-4 text-ui-text-muted">
            Saved to your account when you choose Save.
          </p>
        </header>

        <Button asChild variant="ghost" className="mb-8">
          <Link href="/notes/cloud">Back to cloud notes</Link>
        </Button>

        {loading ? (
          <p role="status" className="border border-ui-line bg-ui-panel p-8">
            Loading note...
          </p>
        ) : noteId && !note ? (
          <div role="alert" className="border border-ui-line bg-ui-panel p-8">
            <p>{error || "Note not found"}</p>
            <Button className="mt-4" onClick={() => void load()}>
              Retry
            </Button>
          </div>
        ) : (
          <>
            <form onSubmit={save} className="border border-ui-line bg-ui-panel p-6 sm:p-8">
              <div>
                <Label htmlFor="cloud-title">Title</Label>
                <Input
                  id="cloud-title"
                  className="mt-3"
                  value={title}
                  onChange={(event) => setTitle(event.target.value)}
                />
              </div>

              <div className="mt-8">
                <Label htmlFor="cloud-content">Content</Label>
                <Textarea
                  id="cloud-content"
                  className="mt-3 min-h-80 resize-y"
                  value={content}
                  onChange={(event) => setContent(event.target.value)}
                />
                <p className="mt-2 text-sm text-ui-text-muted">
                  Markdown supported. Spacing is preserved.
                </p>
              </div>

              {conflict && (
                <div role="alert" className="mt-6 border-l-2 border-ui-error bg-ui-raised p-4">
                  <p>This note changed since you opened it. Your draft is still here.</p>
                  <Button
                    type="button"
                    variant="outline"
                    className="mt-3"
                    onClick={() => void load(true)}
                  >
                    Reload latest, discard this draft
                  </Button>
                </div>
              )}

              <div className="mt-8 flex flex-wrap gap-3 border-t border-ui-line pt-6">
                <Button type="submit" disabled={busy || conflict}>
                  {busy ? "Saving..." : "Save to cloud"}
                </Button>
                <Button asChild variant="outline">
                  <Link href="/notes/cloud">Cancel</Link>
                </Button>
              </div>
            </form>

            {noteId && (
              <section className="mt-8 border border-ui-line bg-ui-panel p-6">
                <h2 className="font-heading text-xl">Delete this note</h2>
                <p className="mt-2 text-ui-text-muted">
                  This permanently removes the cloud note.
                </p>
                <Button
                  variant="destructive"
                  className="mt-5"
                  disabled={busy || conflict}
                  onClick={confirmRemove}
                >
                  Delete note
                </Button>
              </section>
            )}
          </>
        )}
      </div>
    </main>
  );
}
