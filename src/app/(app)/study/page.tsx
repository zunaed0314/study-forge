import type { Metadata } from "next";
import { Reveal } from "@/components/motion/reveal";
import { StudyDeck } from "@/components/study/study-deck";
import { fakeCards } from "@/lib/fake-cards";

export const metadata: Metadata = {
  title: "Study | Study Forge",
  description: "Review your flashcards with active recall and swipe gestures.",
};

export default function StudyPage() {
  return (
    <section
      aria-labelledby="study-heading"
      className="flex flex-1 flex-col items-center justify-center gap-8"
    >
      <Reveal className="space-y-2 text-center">
        <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
          Cell Biology &middot; Quick Practice
        </p>
        <h1
          id="study-heading"
          className="font-heading text-4xl tracking-tight sm:text-5xl"
        >
          Study Session
        </h1>
        <p className="max-w-md text-sm text-muted-foreground sm:text-base">
          Flip each card to test your memory, then swipe or use the buttons to
          rate how well you knew it.
        </p>
      </Reveal>

      <Reveal delay={0.12} className="w-full max-w-md">
        <StudyDeck cards={fakeCards} />
      </Reveal>
    </section>
  );
}
