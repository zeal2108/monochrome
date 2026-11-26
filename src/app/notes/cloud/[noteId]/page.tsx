import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import CloudNoteEditor from "@/components/notes/CloudNoteEditor";

export default async function CloudNotePage({
  params,
}: {
  params: Promise<{ noteId: string }>;
}) {
  if (!(await auth.api.getSession({ headers: await headers() }))) {
    redirect("/auth/login");
  }

  const { noteId } = await params;
  return <CloudNoteEditor noteId={noteId} />;
}
