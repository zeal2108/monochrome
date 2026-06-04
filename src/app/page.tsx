import LandingPage from "@/components/landingPage/hero";
import Image from "next/image";

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center bg-zinc-50 dark:bg-background">
      <LandingPage />
    </div>
  );
}
