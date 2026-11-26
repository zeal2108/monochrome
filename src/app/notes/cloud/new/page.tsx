import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import CloudNoteEditor from "@/components/notes/CloudNoteEditor";

export default async function NewCloudNotePage() {
  if (!(await auth.api.getSession({ headers: await headers() }))) {
    redirect("/auth/login");
  }

  return <CloudNoteEditor />;
}
