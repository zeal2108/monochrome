"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type { CloudNote } from "@/services/notes/note.types";

export default function CloudNotesList() {
  const [notes, setNotes] = useState<CloudNote[]>([]);
  const [cursor, setCursor] = useState<string | null>(null);
  const [loaded, setLoaded] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const load = useCallback(async (next?: string) => {
    setLoading(true);
    setError("");

    try {
      const response = await fetch(
        `/api/notes${next ? `?cursor=${encodeURIComponent(next)}` : ""}`,
        { cache: "no-store" },
      );
      const json = await response.json();

      if (!response.ok || !json.success) {
        throw new Error(json.error?.message || "Could not load notes");
      }

      setNotes((previous) =>
        next ? [...previous, ...json.data.items.filter(
                (item: CloudNote) =>
                  !previous.some((note) => note._id === item._id),
              ),
            ] : json.data.items,
      );
      setCursor(json.data.nextCursor);
      setLoaded(true);
    } catch (cause) {
      const message = cause instanceof Error ? cause.message : "Could not load notes";
      setError(message);
      toast.error("Cloud notes could not be loaded", { description: message });
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    queueMicrotask(() => void load());
  }, [load]);

  return (
    <section aria-label="Cloud notes">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-heading text-2xl font-semibold">Cloud library</h2>
          <p className="mt-2 text-ui-text-muted">Only you can see these notes.</p>
        </div>
        <Button asChild>
          <Link href="/notes/cloud/new">New cloud note</Link>
        </Button>
      </div>

      {!loaded && loading && (
        <p role="status" className="border border-ui-line bg-ui-panel p-8">
          Loading cloud notes...
        </p>
      )}

      {loaded && notes.length === 0 && (
        <div className="border border-ui-line bg-ui-panel p-10 text-center">
          <h3 className="font-heading text-xl">No cloud notes yet</h3>
          <p className="mt-2 text-ui-text-muted">
            Create a note to keep it with your account.
          </p>
          <Button asChild className="mt-6">
            <Link href="/notes/cloud/new">Create cloud note</Link>
          </Button>
        </div>
      )}

      {notes.length > 0 && (
        <ul className="grid gap-4 sm:grid-cols-2">
          {notes.map((note) => (
            <li key={note._id}>
              <Card className="h-full">
                <CardHeader>
                  <CardTitle className="wrap-break-word">{note.title}</CardTitle>
                  <CardDescription className="line-clamp-3 whitespace-pre-wrap wrap-break-word">
                    {note.content}
                  </CardDescription>
                </CardHeader>
                <CardContent className="flex items-center justify-between gap-3">
                  <time dateTime={note.updatedAt} className="text-sm text-ui-text-muted">
                    Updated {new Date(note.updatedAt).toLocaleDateString()}
                  </time>
                  <Button asChild variant="outline" size="sm">
                    <Link href={`/notes/cloud/${note._id}`}>
                      Open <span className="sr-only">{note.title}</span>
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            </li>
          ))}
        </ul>
      )}

      {error && (
        <div role="alert" className="mt-6 border border-ui-error bg-ui-panel p-4">
          <p>{error}</p>
          <Button
            variant="outline"
            className="mt-3"
            onClick={() => void load(loaded ? cursor ?? undefined : undefined)}
          >
            Retry
          </Button>
        </div>
      )}

      {cursor && !error && (
        <Button
          variant="outline"
          className="mt-6"
          disabled={loading}
          onClick={() => void load(cursor)}
        >
          {loading ? "Loading..." : "Load more"}
        </Button>
      )}
    </section>
  );
}
