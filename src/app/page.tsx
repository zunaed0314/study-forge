import Image from "next/image";
import { ThemeToggle } from "@/components/theme-toggle";
import { Reveal } from "@/components/motion/reveal";
export default function Home() {
  return (
    <main className="p-10 space-y-4">
      <ThemeToggle />
      <Reveal>
        <h1 className="font-heading text-5xl">Study Forge</h1>
      </Reveal>
      <Reveal delay={0.15}>
        <p className="font-sans">
          Learn faster with an AI that knows your notes.
        </p>
      </Reveal>
      <Reveal delay={0.3}>
        <p className="font-mono text-sm">1,248 cards reviewed</p>
      </Reveal>
    </main>
  );
}
