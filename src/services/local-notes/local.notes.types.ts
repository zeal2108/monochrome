import { z } from "zod";

export const localNoteIdSchema = z.uuid();

export const localNoteSchema = z.object({
  id: z.uuid(),
  title: z.string().trim().min(3, "Title must be at least 3 characters"),
  content: z.string().refine((value) => value.trim().length > 0, "Content is required"),
  createdAt: z.date(),
  updatedAt: z.date(),
});

export const localNoteInputSchema = localNoteSchema.omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const localNoteUpdateSchema = localNoteInputSchema
  .partial()
  .refine(
    (input) => input.title !== undefined || input.content !== undefined,
    "Provide a title or content to update",
  );

export type LocalNoteType = z.infer<typeof localNoteSchema>;
export type LocalNoteInputType = z.infer<typeof localNoteInputSchema>;
export type LocalNoteUpdateType = z.infer<typeof localNoteUpdateSchema>;

