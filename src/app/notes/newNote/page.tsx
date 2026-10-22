"use client";

import { useState } from "react";
import Link from "next/link";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { LucideMessageCircleWarning } from "lucide-react";
import { useCreateLocalNote } from "@/hooks/local-notes/use-local-notes";
import { localNoteInputSchema, type LocalNoteInputType } from "@/services/local-notes/local-notes.types";
import { localNoteErrorMessage } from "@/components/notes/local-note-error";

export default function NewNotePage() {
  const {
    createLocalNote,
    isPending: isCreatingLocalNote,
    reset: resetCreateLocalNote,
  } = useCreateLocalNote();
  const [successMessage, setSuccessMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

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
    setSuccessMessage("");
    setErrorMessage("");

    try {
      resetCreateLocalNote();
      await createLocalNote(data);
      setSuccessMessage("Note saved locally in this browser!");
      reset();

      setTimeout(() => {
        setSuccessMessage("");
      }, 3000);
    } catch (error) {
      setErrorMessage(localNoteErrorMessage(error));
    }
  };

  return (
    <main className="min-h-screen bg-background text-foreground">
      {/* Ambient Glow */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -right-40 -top-40 h-[600px] w-[600px] rounded-full bg-primary/5 blur-[180px]" />
        <div className="absolute bottom-0 left-0 h-[400px] w-[400px] rounded-full bg-primary/5 blur-[160px]" />
      </div>

      {/* Floating Identifier */}
      <div className="fixed right-8 top-8 hidden md:block">
        <span className="font-mono text-xs uppercase tracking-[0.25em] text-muted-foreground">
          NOTE-001
        </span>
      </div>

      <div className="relative mx-auto max-w-4xl px-8 py-24">
        {/* Editorial Header */}
        <header className="mb-20">
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-brand-periwinkle">
            NOTES / NEW
          </p>

          <h1 className="mt-4 font-display text-5xl font-semibold tracking-tight md:text-7xl">
            What&apos;s on your mind?
          </h1>

          <p className="mt-4 max-w-lg text-muted-foreground">
            Write now. This note stays in this browser.
          </p>
        </header>

        <form onSubmit={handleSubmit(onSubmit)}>
          {/* Title */}
          <div>
            <Input
              placeholder="Untitled"
              {...register("title")}
              aria-invalid={errors.title ? "true" : "false"}
              className="
                h-auto
                rounded-none
                border-0
                border-b
                border-border
                bg-transparent
                px-0
                py-5
                text-4xl
                font-display
                shadow-none
                placeholder:text-muted-foreground/40
                focus-visible:ring-0
                focus-visible:border-primary
              "
            />

            {errors.title && (
              <p className="mt-3 text-sm text-destructive flex items-center justify-start gap-2">
                <LucideMessageCircleWarning />
                {errors.title.message}
              </p>
            )}
          </div>

          {/* Content Section */}
          <section className="mt-14">
            <div className="mb-4 flex items-center justify-between">
              <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
                Content | MARKDOWN SUPPORTED
              </span>

              <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
                {contentLength} chars
              </span>
            </div>

            <Textarea
              placeholder="Start writing..."
              {...register("content")}
              aria-invalid={errors.content ? "true" : "false"}
              className="
                min-h-105
                resize-none
                border-0
                bg-transparent
                p-0
                text-lg
                leading-8
                shadow-none
                placeholder:text-muted-foreground/40
                focus-visible:ring-0
              "
            />

            {errors.content && (
              <p className="mt-3 text-sm text-destructive flex items-center justify-start gap-2">
                <LucideMessageCircleWarning />
                {errors.content.message}
              </p>
            )}
          </section>

          {/* Messages */}
          {successMessage && (
            <div className="mt-10 rounded-xl border border-green-500/20 bg-green-500/5 px-4 py-3 text-sm text-green-400">
              {successMessage}
            </div>
          )}

          {errorMessage && (
            <div className="mt-10 rounded-xl border border-destructive/20 bg-destructive/5 px-4 py-3 text-sm text-destructive">
              {errorMessage}
            </div>
          )}

          {/* Footer Actions */}
          <div className="mt-16 flex flex-col gap-4 border-t border-border pt-8 sm:flex-row sm:items-center">
            <Button
              type="submit"
              disabled={isCreatingLocalNote}
              className="
                w-fit
                
                px-6
                transition-all
                hover:shadow-lg
                hover:shadow-primary/20
              "
            >
              {isCreatingLocalNote ? "Saving..." : "Save Locally"}
            </Button>

            <span className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
              Stored locally in this browser
            </span>
            <Link href="/notes" className="text-sm text-brand-periwinkle underline-offset-4 hover:underline">
              View local notes
            </Link>
          </div>
        </form>
      </div>
    </main>
  );
}
