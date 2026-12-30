"use client";

import { animate, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";

const STRAIGHT = 1;
const SLOUCHED = 0;

// Animates the figure from slouched to straight.
// It runs once on load, and again each time a new body part is chosen.
export function usePosture(selectedId: string) {
  const [progress, setProgress] = useState(SLOUCHED);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (reduceMotion) {
      setProgress(STRAIGHT);
      return;
    }

    const animation = animate(0.12, STRAIGHT, {
      type: "spring",
      stiffness: 38,
      damping: 9,
      delay: 0.25,
      onUpdate: setProgress,
    });

    return () => animation.stop();
  }, [selectedId, reduceMotion]);

  return progress;
}
