import LocalNoteDetail from "@/components/notes/LocalNoteDetail";

export default async function LocalNotePage({
  params,
}: {
  params: Promise<{ noteId: string }>;
}) {
  const { noteId } = await params;

  return <LocalNoteDetail noteId={noteId} />;
}
