"use client";

import { useCallback, useState } from "react";
import { useLiveQuery } from "dexie-react-hooks";

import {
  createLocalNote as createLocalNoteService,
  deleteLocalNote as deleteLocalNoteService,
  getLocalNote,
  listLocalNotes,
  updateLocalNote as updateLocalNoteService,
} from "@/services/local-notes/local-notes.queries";
import type {
  LocalNoteInputType,
  LocalNoteUpdateType,
} from "@/services/local-notes/local-notes.types";

type MutationState<TArguments extends readonly unknown[], TResult> = {
  mutate: (...arguments_: TArguments) => Promise<TResult>;
  isPending: boolean;
  error: Error | null;
  reset: () => void;
};

function toError(error: unknown): Error {
  return error instanceof Error ? error : new Error("Local note action failed");
}

function useLocalNoteMutation<TArguments extends readonly unknown[], TResult>(
  mutation: (...arguments_: TArguments) => Promise<TResult>,
): MutationState<TArguments, TResult> {
  const [isPending, setIsPending] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  const mutate = useCallback(
    async (...arguments_: TArguments): Promise<TResult> => {
      setIsPending(true);
      setError(null);

      try {
        return await mutation(...arguments_);
      } catch (caughtError) {
        const actionError = toError(caughtError);
        setError(actionError);
        throw actionError;
      } finally {
        setIsPending(false);
      }
    },
    [mutation],
  );

  const reset = useCallback(() => {
    setError(null);
  }, []);

  return { mutate, isPending, error, reset };
}

export function useLocalNotes() {
  const notes = useLiveQuery(() => listLocalNotes(), [], null);

  return {
    notes: notes ?? [],
    isLoading: notes === null,
  };
}

export function useLocalNote(id: string) {
  const note = useLiveQuery(() => getLocalNote(id), [id], null);

  return {
    note: note ?? undefined,
    isLoading: note === null,
  };
}

export function useCreateLocalNote() {
  const mutation = useLocalNoteMutation(
    (input: LocalNoteInputType) => createLocalNoteService(input),
  );

  return {
    createLocalNote: mutation.mutate,
    isPending: mutation.isPending,
    error: mutation.error,
    reset: mutation.reset,
  };
}

export function useUpdateLocalNote() {
  const mutation = useLocalNoteMutation(
    (id: string, input: LocalNoteUpdateType) =>
      updateLocalNoteService(id, input),
  );

  return {
    updateLocalNote: mutation.mutate,
    isPending: mutation.isPending,
    error: mutation.error,
    reset: mutation.reset,
  };
}

export function useDeleteLocalNote() {
  const mutation = useLocalNoteMutation((id: string) =>
    deleteLocalNoteService(id),
  );

  return {
    deleteLocalNote: mutation.mutate,
    isPending: mutation.isPending,
    error: mutation.error,
    reset: mutation.reset,
  };
}
