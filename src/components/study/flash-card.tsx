"use client";

import { useState } from "react";
import { motion } from "motion/react";

interface FlashCardProps {
  question: string;
  answer: string;
}

export function FlashCard({ question, answer }: FlashCardProps) {
  const [flipped, setFlipped] = useState(false);

  const faceStyle: React.CSSProperties = {
    backfaceVisibility: "hidden",
    WebkitBackfaceVisibility: "hidden",
  };

  return (
    <button
      type="button"
      onClick={() => setFlipped((f) => !f)}
      className="h-64 w-full max-w-md cursor-pointer"
      style={{ perspective: 1000 }}
    >
      <motion.div
        className="relative h-full w-full"
        style={{ transformStyle: "preserve-3d" }}
        animate={{ rotateY: flipped ? 180 : 0 }}
        transition={{ type: "spring", stiffness: 260, damping: 22 }}
      >
        <div
          style={faceStyle}
          className="absolute inset-0 flex flex-col items-center justify-center gap-3 rounded-2xl border bg-card p-6 text-card-foreground shadow-sm"
        >
          <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
            Question
          </span>
          <p className="font-heading text-2xl">{question}</p>
        </div>
        <div
          style={{ ...faceStyle, transform: "rotateY(180deg)" }}
          className="absolute inset-0 flex flex-col items-center justify-center gap-3 rounded-2xl border bg-primary p-6 text-primary-foreground shadow-sm"
        >
          <span className="font-mono text-xs uppercase tracking-widest opacity-70">
            Answer
          </span>
          <p className="font-heading text-2xl">{answer}</p>
        </div>
      </motion.div>
    </button>
  );
}
