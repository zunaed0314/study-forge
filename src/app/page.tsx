import Image from "next/image";
import { ThemeToggle } from "@/components/theme-toggle";
export default function Home() {
  return (
    <main className="p-10 space-y-4">
      <ThemeToggle />
      <h1 className="font-heading text-5xl">Study Forge</h1>
      <p className="font-sans">
        Learn faster with an AI that knows your notes.
      </p>
      <p className="font-mono text-sm">1,248 cards reviewed</p>
    </main>
  );
}
