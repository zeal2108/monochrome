import { LocalNotesQuotaError } from "@/services/local-notes/local-notes.queries";

function asMiB(bytes: number): string {
  return (bytes / (1024 * 1024)).toFixed(1);
}

export function localNoteErrorMessage(error: unknown): string {
  if (error instanceof LocalNotesQuotaError) {
    return `Local notes use ${asMiB(error.usedBytes)} MiB of ${asMiB(error.limitBytes)} MiB. This save would use ${asMiB(error.proposedBytes)} MiB. Delete older local notes to free space. Your text is still here.`;
  }

  if (error instanceof Error && error.name === "QuotaExceededError") {
    return "Browser storage is full. Delete older local notes to free space. Your text is still here.";
  }

  return error instanceof Error ? error.message : "Could not save this note.";
}
