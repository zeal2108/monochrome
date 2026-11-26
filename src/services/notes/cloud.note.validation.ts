import { z } from "zod";

export const noteInputSchema = z.object({
  title: z.string().trim().min(3, "Title must be at least 3 characters"),
  content: z.string().refine((value) => value.trim().length > 0, "Content is required"),
});

export const updateNoteSchema = noteInputSchema.extend({
  expectedRevision: z.number().int().nonnegative(),
});

export const deleteNoteSchema = z.object({ expectedRevision: z.number().int().nonnegative() });
