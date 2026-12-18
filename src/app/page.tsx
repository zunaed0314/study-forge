import { ThemeToggle } from "@/components/theme-toggle";
import { Reveal } from "@/components/motion/reveal";
import { StudyDeck } from "@/components/study/study-deck";
import { fakeCards } from "@/lib/fake-cards";

export default function HomePage() {
  return (
    <main className="mx-auto flex w-full max-w-2xl flex-1 flex-col justify-center gap-6 overflow-x-clip px-6 py-16">
      <div className="flex items-center justify-between">
        <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
          Step 4
        </span>
        <ThemeToggle />
      </div>

      <Reveal>
        <h1 className="font-heading text-5xl tracking-tight">Study Forge</h1>
      </Reveal>

      <Reveal delay={0.12}>
        <p className="text-base text-muted-foreground">
          Learn faster with an AI that knows your notes.
        </p>
      </Reveal>

      <Reveal delay={0.24}>
        <StudyDeck cards={fakeCards} />
      </Reveal>
    </main>
  );
}
