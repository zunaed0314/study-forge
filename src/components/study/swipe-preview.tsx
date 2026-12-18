"use client";

import { useState } from "react";
import toast from "react-hot-toast";
import { FlashCard } from "@/components/study/flash-card";
import { SwipeCard, type SwipeDirection } from "@/components/study/swipe-card";

export function SwipePreview() {
  // Changing this key resets SwipeCard and FlashCard back to their fresh initial state.
  const [attempt, setAttempt] = useState(0);

  function handleSwipe(direction: SwipeDirection) {
    if (direction === "right") {
      toast.success("Knew it!");
    } else {
      toast("Marked for review again");
    }

    setAttempt((prev) => prev + 1);
  }

  return (
    <SwipeCard key={attempt} onSwipe={handleSwipe}>
      <FlashCard
        question="What does the mitochondria do?"
        answer="Produces most of the cell's ATP (energy)."
      />
    </SwipeCard>
  );
}
