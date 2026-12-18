"use client";

import { useImperativeHandle, useRef } from "react";
import { animated, useSpring } from "@react-spring/web";
import { useDrag } from "@use-gesture/react";

const SWIPE_THRESHOLD = 120;
const FLICK_VELOCITY = 0.5;
const MIN_FLICK_DISTANCE = 20;
const FLING_DISTANCE = 700;

export type SwipeDirection = "left" | "right";

export interface SwipeCardHandle {
  swipe: (direction: SwipeDirection) => void;
}

interface SwipeCardProps {
  children: React.ReactNode;
  onSwipe?: (direction: SwipeDirection) => void;
  ref?: React.Ref<SwipeCardHandle>;
}

export function SwipeCard({ children, onSwipe, ref }: SwipeCardProps) {
  const [style, api] = useSpring(() => ({
    x: 0,
    rotate: 0,
    opacity: 1,
  }));

  // Tracks whether the last pointer interaction was a drag, so we can block the accidental click.
  const wasDragged = useRef(false);

  // Prevents a second swipe from firing while the card is already flying off screen.
  const hasSwiped = useRef(false);

  function fling(direction: SwipeDirection) {
    if (hasSwiped.current) return;
    hasSwiped.current = true;

    const sign = direction === "right" ? 1 : -1;

    api.start({
      x: sign * FLING_DISTANCE,
      rotate: sign * 25,
      opacity: 0,
      onRest: (result) => {
        if (result.finished) {
          onSwipe?.(direction);
        }
      },
    });
  }

  // Lets a parent component (buttons or keyboard shortcuts) trigger the same fling animation.
  useImperativeHandle(ref, () => ({
    swipe: fling,
  }));

  const bind = useDrag(
    ({
      down,
      first,
      last,
      tap,
      movement: [mx],
      velocity: [vx],
      direction: [dx],
    }) => {
      if (hasSwiped.current) return;

      if (first) wasDragged.current = false;
      if (last) wasDragged.current = !tap;

      const draggedPastThreshold = Math.abs(mx) > SWIPE_THRESHOLD;
      const flickedFast =
        vx > FLICK_VELOCITY && Math.abs(mx) > MIN_FLICK_DISTANCE;
      const shouldFling = !down && (draggedPastThreshold || flickedFast);

      if (shouldFling) {
        const isRight = mx !== 0 ? mx > 0 : dx > 0;
        fling(isRight ? "right" : "left");
        return;
      }

      api.start({
        x: down ? mx : 0,
        rotate: down ? mx / 20 : 0,
        immediate: down,
      });
    },
    { axis: "x", filterTaps: true },
  );

  // Derived overlay opacities driven directly by the live x spring value (0 -> 1 at threshold).
  const rightOverlayOpacity = style.x.to({
    range: [0, SWIPE_THRESHOLD],
    output: [0, 1],
    extrapolate: "clamp",
  });

  const leftOverlayOpacity = style.x.to({
    range: [-SWIPE_THRESHOLD, 0],
    output: [1, 0],
    extrapolate: "clamp",
  });

  function handleClickCapture(event: React.MouseEvent<HTMLDivElement>) {
    if (!wasDragged.current) return;

    event.stopPropagation();
    event.preventDefault();
    wasDragged.current = false;
  }

  return (
    <animated.div
      {...bind()}
      style={style}
      onClickCapture={handleClickCapture}
      className="relative w-full max-w-md touch-pan-y select-none"
    >
      {children}

      {/* Green "Knew it" feedback overlay when dragging right */}
      <animated.div
        style={{ opacity: rightOverlayOpacity }}
        className="pointer-events-none absolute inset-0 flex items-center justify-center rounded-2xl bg-emerald-100/90 ring-2 ring-emerald-500 dark:bg-emerald-950/90"
      >
        <span className="font-heading text-3xl text-emerald-700 dark:text-emerald-300">
          Knew it
        </span>
      </animated.div>

      {/* Red "Again" feedback overlay when dragging left */}
      <animated.div
        style={{ opacity: leftOverlayOpacity }}
        className="pointer-events-none absolute inset-0 flex items-center justify-center rounded-2xl bg-rose-100/90 ring-2 ring-rose-500 dark:bg-rose-950/90"
      >
        <span className="font-heading text-3xl text-rose-700 dark:text-rose-300">
          Again
        </span>
      </animated.div>
    </animated.div>
  );
}
