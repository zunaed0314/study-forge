"use client";

import { useState } from "react";
import { motion } from "motion/react";

interface FlashCardProps {
  question: string;
  answer: string;
  flipped?: boolean;
  onFlip?: () => void;
}

const cardFaceStyle: React.CSSProperties = {
  backfaceVisibility: "hidden",
  WebkitBackfaceVisibility: "hidden",
};

export function FlashCard({
  question,
  answer,
  flipped,
  onFlip,
}: FlashCardProps) {
  const [internalFlipped, setInternalFlipped] = useState(false);

  const isControlled = flipped !== undefined;
  const isFlipped = isControlled ? flipped : internalFlipped;

  function handleFlip() {
    if (isControlled) {
      onFlip?.();
    } else {
      setInternalFlipped((prev) => !prev);
    }
  }

  return (
    <button
      type="button"
      onClick={handleFlip}
      aria-pressed={isFlipped}
      className="block h-64 w-full max-w-md cursor-pointer rounded-2xl text-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      style={{ perspective: 1000 }}
    >
      <motion.div
        className="relative h-full w-full"
        style={{ transformStyle: "preserve-3d" }}
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        transition={{ type: "spring", stiffness: 260, damping: 22 }}
      >
        {/* Front face: Question */}
        <div
          style={cardFaceStyle}
          className="absolute inset-0 flex flex-col items-center justify-between rounded-2xl border bg-card p-6 text-card-foreground shadow-sm"
        >
          <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
            Question
          </span>
          <p className="font-heading text-2xl leading-snug">{question}</p>
          <span className="font-mono text-xs text-muted-foreground">
            Tap to reveal answer
          </span>
        </div>

        {/* Back face: Answer*/}
        <div
          style={{ ...cardFaceStyle, transform: "rotateY(180deg)" }}
          className="absolute inset-0 flex flex-col items-center justify-between rounded-2xl border bg-primary p-6 text-primary-foreground shadow-sm"
        >
          <span className="font-mono text-xs uppercase tracking-widest opacity-70">
            Answer
          </span>
          <p className="font-heading text-2xl leading-snug">{answer}</p>
          <span className="font-mono text-xs opacity-70">
            Tap to see question
          </span>
        </div>
      </motion.div>
    </button>
  );
}
