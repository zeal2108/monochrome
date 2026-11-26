import { redirect } from "next/navigation";

export default async function OldCloudNotePage({
  params,
}: {
  params: Promise<{ noteId: string }>;
}) {
  const { noteId } = await params;
  redirect(`/notes/cloud/${encodeURIComponent(noteId)}`);
}
