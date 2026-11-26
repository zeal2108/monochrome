import { Types } from "mongoose";
import { connectDB } from "@/lib/db";
import { Note, type NoteModel } from "@/models/Note";
import type { CloudNote } from "./note.types";

type NoteDocument = NoteModel & { _id: Types.ObjectId; createdAt: Date; updatedAt: Date };

function serialize(note: NoteDocument): CloudNote {
  return {
    _id: note._id.toString(), title: note.title, content: note.content,
    revision: note.revision ?? 0,
    createdAt: new Date(note.createdAt).toISOString(),
    updatedAt: new Date(note.updatedAt).toISOString(),
  };
}

let preparation: Promise<void> | undefined;

// Includes notes written before revision existed.
async function prepareNotes() {
  if (!preparation) preparation = (async () => {
    await connectDB();
    await Note.collection.updateMany({ revision: { $exists: false } }, { $set: { revision: 0 } });
    await Note.createIndexes();
  })().catch((error) => { preparation = undefined; throw error; });
  await preparation;
}

export async function createNote(data: Omit<NoteModel, "revision">): Promise<CloudNote> {
  await connectDB();
  const note = await Note.create(data);
  return serialize(note.toObject() as NoteDocument);
}

export async function createCloudNote(owner: string, title: string, content: string): Promise<CloudNote> {
  await prepareNotes();
  const note = await Note.create({ title, content, createdBy: owner });
  return serialize(note.toObject() as NoteDocument);
}

export async function listCloudNotes(owner: string, cursor?: { updatedAt: Date; id: string }) {
  await prepareNotes();
  const where: Record<string, unknown> = { createdBy: owner };
  if (cursor) where.$or = [
    { updatedAt: { $lt: cursor.updatedAt } },
    { updatedAt: cursor.updatedAt, _id: { $lt: new Types.ObjectId(cursor.id) } },
  ];
  const found = await Note.find(where).sort({ updatedAt: -1, _id: -1 }).limit(51).lean<NoteDocument[]>();
  const items = found.slice(0, 50).map(serialize);
  const last = items.at(-1);
  const nextCursor = found.length > 50 && last
    ? Buffer.from(JSON.stringify({ updatedAt: last.updatedAt, id: last._id })).toString("base64url")
    : null;
  return { items, nextCursor };
}

export async function getOwnedCloudNote(owner: string, id: string): Promise<CloudNote | null> {
  await prepareNotes();
  const note = await Note.findOne({ _id: id, createdBy: owner }).lean<NoteDocument>();
  return note ? serialize(note) : null;
}

export async function updateOwnedCloudNote(owner: string, id: string, expectedRevision: number, title: string, content: string) {
  await prepareNotes();
  const note = await Note.findOneAndUpdate(
    { _id: id, createdBy: owner, revision: expectedRevision },
    { $set: { title, content }, $inc: { revision: 1 } }, { new: true },
  ).lean<NoteDocument>();
  if (note) return { kind: "ok" as const, note: serialize(note) };
  return { kind: (await getOwnedCloudNote(owner, id)) ? "conflict" as const : "missing" as const };
}

export async function deleteOwnedCloudNote(owner: string, id: string, expectedRevision: number) {
  await prepareNotes();
  const result = await Note.deleteOne({ _id: id, createdBy: owner, revision: expectedRevision });
  if (result.deletedCount) return "ok" as const;
  return (await getOwnedCloudNote(owner, id)) ? "conflict" as const : "missing" as const;
}
