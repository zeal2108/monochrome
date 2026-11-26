"use client";

import Link from "next/link";
import { toast } from "sonner";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { LucideMessageCircleWarning } from "lucide-react";
import { useCreateLocalNote } from "@/hooks/local-notes/use.local.notes";
import { localNoteInputSchema, type LocalNoteInputType } from "@/services/local-notes/local.notes.types";
import { localNoteErrorMessage } from "@/components/notes/local.note.error";

export default function NewNotePage() {
  const {
    createLocalNote,
    isPending: isCreatingLocalNote,
    reset: resetCreateLocalNote,
  } = useCreateLocalNote();

  const {
    register,
    handleSubmit,
    reset,
    control,
    formState: { errors },
  } = useForm<LocalNoteInputType>({
    resolver: zodResolver(localNoteInputSchema),
  });

  const contentValue = useWatch({
    control,
    name: "content",
    defaultValue: "",
  });

  const contentLength = contentValue?.length || 0;
  const onSubmit = async (data: LocalNoteInputType) => {
    try {
      resetCreateLocalNote();
      await createLocalNote(data);
      toast.success("Note saved in this browser");
      reset();
    } catch (error) {
      toast.error("Local note could not be saved", {
        description: localNoteErrorMessage(error),
      });
    }
  };

  return (
    <main data-ui="tactile" className="min-h-screen">
      <div className="mx-auto max-w-4xl px-4 py-12 sm:px-8 sm:py-20">
        <header className="mb-16">
          <p className="font-mono text-xs font-medium leading-[1.3] tracking-[0.1em] text-ui-text-muted uppercase">
            NOTES / NEW
          </p>

          <h1 className="mt-4 font-heading text-[2rem] font-semibold leading-[1.1] tracking-[-0.025em] sm:text-[2.5rem]">
            What&apos;s on your mind?
          </h1>

          <p className="mt-4 max-w-lg text-ui-text-muted">
            Write now. This note stays in this browser.
          </p>
        </header>

        <form onSubmit={handleSubmit(onSubmit)}>
          <div>
            <Label htmlFor="new-note-title" className="mb-3">
              Title
            </Label>
            <Input
              id="new-note-title"
              placeholder="Add a title"
              {...register("title")}
              aria-invalid={errors.title ? "true" : "false"}
              aria-describedby={errors.title ? "new-note-title-error" : undefined}
            />

            {errors.title && (
              <p
                id="new-note-title-error"
                className="mt-3 flex items-center gap-2 text-sm text-ui-error"
              >
                <LucideMessageCircleWarning
                  aria-hidden="true"
                  className="size-4 shrink-0"
                />
                {errors.title.message}
              </p>
            )}
          </div>

          <section className="mt-8">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <Label htmlFor="new-note-content">
                Content <span className="sr-only">(Markdown supported)</span>
              </Label>

              <span className="font-mono text-xs font-medium leading-[1.3] tracking-[0.1em] text-ui-text-muted uppercase">
                {contentLength} chars
              </span>
            </div>

            <Textarea
              id="new-note-content"
              placeholder="Start writing..."
              {...register("content")}
              aria-invalid={errors.content ? "true" : "false"}
              aria-describedby={errors.content ? "new-note-content-error" : "new-note-content-hint"}
              className="min-h-80 resize-y"
            />
            <p
              id="new-note-content-hint"
              className="mt-2 text-sm text-ui-text-muted"
            >
              Markdown supported.
            </p>

            {errors.content && (
              <p
                id="new-note-content-error"
                className="mt-3 flex items-center gap-2 text-sm text-ui-error"
              >
                <LucideMessageCircleWarning
                  aria-hidden="true"
                  className="size-4 shrink-0"
                />
                {errors.content.message}
              </p>
            )}
          </section>

          <div className="mt-8 flex flex-col gap-4 border-t border-border pt-8 sm:flex-row sm:items-center">
            <Button
              type="submit"
              disabled={isCreatingLocalNote}
              aria-busy={isCreatingLocalNote}
              className="w-fit px-6"
            >
              {isCreatingLocalNote ? "Saving..." : "Save Locally"}
            </Button>

            <span className="font-mono text-xs font-medium leading-[1.3] tracking-[0.1em] text-ui-text-muted uppercase">
              Stored locally in this browser
            </span>
            <Button asChild variant="ghost">
              <Link href="/notes">View local notes</Link>
            </Button>
          </div>
        </form>
      </div>
    </main>
  );
}
