"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { FiCheck, FiRotateCw, FiX } from "react-icons/fi";
import { Button } from "@/components/ui/button";
import { FlashCard } from "@/components/study/flash-card";
import {
  SwipeCard,
  type SwipeCardHandle,
  type SwipeDirection,
} from "@/components/study/swipe-card";
import type { DeckCard } from "@/lib/fake-cards";

interface StudyDeckProps {
  cards: DeckCard[];
}

export function StudyDeck({ cards }: StudyDeckProps) {
  const [index, setIndex] = useState(0);
  const [known, setKnown] = useState(0);
  const [flipped, setFlipped] = useState(false);

  // Connects the Again / Knew it buttons and arrow keys to SwipeCard's fly-off animation.
  const swipeRef = useRef<SwipeCardHandle>(null);

  // Derived values: calculated from state instead of stored separately so they stay in sync.
  const total = cards.length;
  const again = index - known;
  const isDone = total > 0 && index >= total;
  const currentCard = cards[index];
  const progress = total > 0 ? (index / total) * 100 : 0;

  useEffect(() => {
    if (isDone || total === 0) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.repeat || event.metaKey || event.ctrlKey || event.altKey) {
        return;
      }

      const target = event.target instanceof HTMLElement ? event.target : null;

      // Never trigger study shortcuts while the user is typing in a form field.
      const isTyping =
        target !== null &&
        (target.isContentEditable ||
          target.closest("input, textarea, select") !== null);

      if (isTyping) return;

      if (event.key === "ArrowLeft") {
        event.preventDefault();
        swipeRef.current?.swipe("left");
        return;
      }

      if (event.key === "ArrowRight") {
        event.preventDefault();
        swipeRef.current?.swipe("right");
        return;
      }

      if (event.key === " " || event.key === "Enter") {
        // Let focused buttons/links handle Space and Enter natively (prevents double-flipping FlashCard).
        const isInteractive =
          target !== null && target.closest("button, a") !== null;

        if (isInteractive) return;

        event.preventDefault();
        setFlipped((prev) => !prev);
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isDone, total]);

  function handleSwipe(direction: SwipeDirection) {
    if (direction === "right") {
      setKnown((prev) => prev + 1);
    }

    setFlipped(false);
    setIndex((prev) => prev + 1);
  }

  function triggerSwipe(direction: SwipeDirection) {
    swipeRef.current?.swipe(direction);
  }

  function toggleFlip() {
    setFlipped((prev) => !prev);
  }

  function handleRestart() {
    setIndex(0);
    setKnown(0);
    setFlipped(false);
  }

  if (total === 0) {
    return (
      <div className="flex h-64 w-full max-w-md flex-col items-center justify-center gap-2 rounded-2xl border bg-card p-6 text-center text-card-foreground shadow-sm">
        <h2 className="font-heading text-2xl">No cards to study</h2>
        <p className="text-sm text-muted-foreground">
          Add cards to this deck to start a study session.
        </p>
      </div>
    );
  }

  return (
    <div className="w-full max-w-md space-y-4">
      {/* Header row: card counter and running score */}
      <div className="flex items-center justify-between font-mono text-xs text-muted-foreground">
        <span>
          Card {Math.min(index + 1, total)} of {total}
        </span>
        <span>
          {known} knew it &middot; {again} again
        </span>
      </div>

      {/* Animated progress bar */}
      <div
        role="progressbar"
        aria-valuenow={index}
        aria-valuemin={0}
        aria-valuemax={total}
        aria-label="Study session progress"
        className="h-2 w-full overflow-hidden rounded-full bg-muted"
      >
        <motion.div
          className="h-full rounded-full bg-primary"
          initial={false}
          animate={{ width: `${progress}%` }}
          transition={{ type: "spring", stiffness: 120, damping: 20 }}
        />
      </div>

      {/* Smooth switch between the active card deck and the session summary */}
      <AnimatePresence mode="wait" initial={false}>
        {isDone ? (
          <motion.div
            key="summary"
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -12 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="flex h-64 w-full flex-col items-center justify-center gap-4 rounded-2xl border bg-card p-6 text-center text-card-foreground shadow-sm"
          >
            <h2 className="font-heading text-3xl">Session complete</h2>
            <p className="font-mono text-sm text-muted-foreground">
              {known} knew it &middot; {again} again
            </p>
            <Button onClick={handleRestart}>
              <FiRotateCw />
              Study again
            </Button>
          </motion.div>
        ) : (
          <motion.div
            key="deck"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="space-y-4"
          >
            <motion.div
              key={currentCard.id}
              initial={{ opacity: 0, scale: 0.92, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ type: "spring", stiffness: 260, damping: 24 }}
            >
              <SwipeCard ref={swipeRef} onSwipe={handleSwipe}>
                <FlashCard
                  question={currentCard.question}
                  answer={currentCard.answer}
                  flipped={flipped}
                  onFlip={toggleFlip}
                />
              </SwipeCard>
            </motion.div>

            <div className="grid grid-cols-2 gap-3">
              <Button
                variant="outline"
                size="lg"
                onClick={() => triggerSwipe("left")}
                className="border-rose-200 text-rose-700 hover:bg-rose-50 hover:text-rose-800 dark:border-rose-900 dark:text-rose-300 dark:hover:bg-rose-950"
              >
                <FiX />
                Again
              </Button>

              <Button
                variant="outline"
                size="lg"
                onClick={() => triggerSwipe("right")}
                className="border-emerald-200 text-emerald-700 hover:bg-emerald-50 hover:text-emerald-800 dark:border-emerald-900 dark:text-emerald-300 dark:hover:bg-emerald-950"
              >
                <FiCheck />
                Knew it
              </Button>
            </div>

            <p className="text-center font-mono text-xs text-muted-foreground">
              Space to flip &middot; &larr; again &middot; &rarr; knew it
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
