"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, Trash2 } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  useDeleteLocalNote,
  useLocalNote,
  useUpdateLocalNote,
} from "@/hooks/local-notes/use.local.notes";
import {
  localNoteInputSchema,
  type LocalNoteType,
} from "@/services/local-notes/local.notes.types";
import { localNoteErrorMessage } from "@/components/notes/local.note.error";

function LocalNoteEditor({ note }: { note: LocalNoteType }) {
  const router = useRouter();
  const [title, setTitle] = useState(note.title);
  const [content, setContent] = useState(note.content);
  const [message, setMessage] = useState("Saved in this browser");
  const [errorMessage, setErrorMessage] = useState("");
  const [pendingSaves, setPendingSaves] = useState(0);
  const initialSnapshot = JSON.stringify({
    title: note.title,
    content: note.content,
  });
  const [savedSnapshot, setSavedSnapshot] = useState(initialSnapshot);
  const lastSaved = useRef(initialSnapshot);
  const lastQueued = useRef(initialSnapshot);
  const draft = useRef(initialSnapshot);
  const isRemoving = useRef(false);
  const saveQueue = useRef<Promise<void>>(Promise.resolve());
  const { updateLocalNote } = useUpdateLocalNote();
  const { deleteLocalNote, isPending: isDeleting } = useDeleteLocalNote();
  const isSaving = pendingSaves > 0;
  const validatedDraft = localNoteInputSchema.safeParse({ title, content });
  const currentSnapshot = validatedDraft.success
    ? JSON.stringify(validatedDraft.data)
    : null;
  const isAutoSavePending =
    !isSaving &&
    message === "Unsaved changes" &&
    !errorMessage &&
    currentSnapshot !== null &&
    currentSnapshot !== savedSnapshot;
  const hasOnlyNormalizedChanges =
    message === "Unsaved changes" && currentSnapshot === savedSnapshot;

  const save = useCallback(
    async (nextTitle: string, nextContent: string, announce = false) => {
      if (isRemoving.current) return;
      const parsed = localNoteInputSchema.safeParse({
        title: nextTitle,
        content: nextContent,
      });
      if (!parsed.success) {
        const message = parsed.error.issues[0]?.message ?? "Enter a valid note.";
        setErrorMessage(message);
        if (announce) toast.error(message);
        return;
      }

      const snapshot = JSON.stringify(parsed.data);
      if (snapshot === lastQueued.current) {
        if (snapshot === lastSaved.current) {
          if (nextTitle !== parsed.data.title) {
            setTitle(parsed.data.title);
          }
          setMessage("Saved in this browser");
          if (announce) toast.info("No changes to save");
        }
        return;
      }

      lastQueued.current = snapshot;
      setPendingSaves((count) => count + 1);
      setMessage("Saving...");
      setErrorMessage("");
      const pending = saveQueue.current.catch(() => undefined).then(async () => {
        await updateLocalNote(note.id, parsed.data);
        lastSaved.current = snapshot;
        setSavedSnapshot(snapshot);
        if (
          nextTitle !== parsed.data.title &&
          draft.current === JSON.stringify({ title: nextTitle, content: nextContent })
        ) {
          setTitle(parsed.data.title);
          draft.current = snapshot;
        }
        setMessage(
          draft.current === snapshot ? "Saved in this browser" : "Unsaved changes",
        );
        if (announce) toast.success("Local note saved");
      });
      saveQueue.current = pending;

      try {
        await pending;
      } catch (error) {
        lastQueued.current = lastSaved.current;
        setMessage("Unsaved changes");
        const message = localNoteErrorMessage(error);
        setErrorMessage(message);
        toast.error("Local note could not be saved", { description: message });
      } finally {
        setPendingSaves((count) => count - 1);
      }
    },
    [note.id, updateLocalNote],
  );

  useEffect(() => {
    if (isRemoving.current) return;
    const parsed = localNoteInputSchema.safeParse({ title, content });
    if (!parsed.success) return;
    const snapshot = JSON.stringify(parsed.data);
    if (snapshot === lastSaved.current) return;

    const timer = window.setTimeout(() => {
      void save(title, content);
    }, 800);
    return () => window.clearTimeout(timer);
  }, [title, content, save]);

  async function handleDelete() {
    isRemoving.current = true;
    try {
      await saveQueue.current.catch(() => undefined);
      await deleteLocalNote(note.id);
      toast.success("Local note deleted");
      router.push("/notes");
    } catch (error) {
      isRemoving.current = false;
      const message = error instanceof Error ? error.message : "Could not delete this note.";
      setErrorMessage(message);
      toast.error("Local note could not be deleted", { description: message });
    }
  }

  function confirmRemove() {
    toast.warning("Delete this local note?", {
      id: `delete-local-note-${note.id}`,
      description: "This permanently removes the note from this browser.",
      duration: Infinity,
      action: {
        label: "Delete note",
        onClick: () => {
          void handleDelete();
        },
      },
      cancel: { label: "Keep note", onClick: () => {} },
    });
  }

  return (
    <main className="min-h-screen bg-background text-foreground">
      <div className="mx-auto max-w-4xl px-6 py-12 sm:px-8 sm:py-20">
        <Link
          href="/notes"
          className="inline-flex min-h-11 items-center gap-2 text-sm text-muted-foreground hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
        >
          <ArrowLeft aria-hidden="true" className="size-4" />
          Back to notes
        </Link>

        <header className="mt-10 border-b border-border pb-8">
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-brand-periwinkle">
            NOTES / LOCAL
          </p>
          <h1 className="mt-4 font-display text-4xl font-semibold tracking-tight sm:text-6xl">
            Your local note
          </h1>
          <p className="mt-4 text-sm text-muted-foreground">
            Saved in this browser. Anyone using this browser profile may see it.
          </p>
        </header>

        <form
          className="mt-10 space-y-8"
          onSubmit={(event) => {
            event.preventDefault();
            void save(title, content, true);
          }}
        >
          <div>
            <label
              htmlFor="local-note-title"
              className="mb-3 block font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground"
            >
              Title
            </label>
            <Input
              id="local-note-title"
              value={title}
              onChange={(event) => {
                const nextTitle = event.target.value;
                draft.current = JSON.stringify({ title: nextTitle, content });
                setTitle(nextTitle);
                setMessage("Unsaved changes");
                setErrorMessage("");
              }}
              className="h-auto py-4 font-display text-2xl"
            />
          </div>
          <div>
            <label
              htmlFor="local-note-content"
              className="mb-3 block font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground"
            >
              Content · Markdown supported
            </label>
            <Textarea
              id="local-note-content"
              value={content}
              onChange={(event) => {
                const nextContent = event.target.value;
                draft.current = JSON.stringify({ title, content: nextContent });
                setContent(nextContent);
                setMessage("Unsaved changes");
                setErrorMessage("");
              }}
              className="min-h-80 resize-y text-base leading-7"
            />
          </div>

          <div className="flex flex-wrap items-center gap-4 border-t border-border pt-6">
            <Button type="submit" disabled={isSaving || isDeleting}>
              {isSaving ? "Saving..." : "Save"}
            </Button>
            <span
              role="status"
              aria-live="polite"
              className="inline-flex min-h-10 items-center text-sm text-muted-foreground"
            >
              {isSaving
                ? "Saving in this browser..."
                : isAutoSavePending
                  ? "Auto save in progress..."
                  : hasOnlyNormalizedChanges
                    ? "No changes to save"
                    : message}
            </span>
            <Button
              type="button"
              variant="outline"
              className="sm:ml-auto"
              disabled={isDeleting}
              onClick={confirmRemove}
            >
              <Trash2 aria-hidden="true" /> Delete
            </Button>
          </div>
          {errorMessage && (
            <p role="alert" className="text-sm text-destructive">
              {errorMessage}
            </p>
          )}
        </form>
      </div>
    </main>
  );
}

export default function LocalNoteDetail({ noteId }: { noteId: string }) {
  const { note, isLoading } = useLocalNote(noteId);

  if (isLoading) {
    return (
      <main className="mx-auto max-w-4xl px-8 py-24" role="status">
        Loading note...
      </main>
    );
  }

  if (!note) {
    return (
      <main className="mx-auto max-w-4xl px-8 py-24">
        <h1 className="font-display text-3xl font-semibold">Note not found</h1>
        <Button asChild variant="outline" className="mt-6">
          <Link href="/notes">Back to notes</Link>
        </Button>
      </main>
    );
  }

  return <LocalNoteEditor key={note.id} note={note} />;
}
