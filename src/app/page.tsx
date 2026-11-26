import LandingPage from "@/components/landingPage/hero";
import LandingFooter from "@/components/landingPage/LandingFooter";
import { auth } from "@/lib/auth";
import { headers } from "next/headers";


export default async function Home() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  return (
    <div className="flex flex-col items-center justify-center bg-zinc-50 dark:bg-background">
      <LandingPage userId={session?.user.id ?? null} />
      <LandingFooter isSignedIn={Boolean(session)} />
    </div>
  );
}
//
