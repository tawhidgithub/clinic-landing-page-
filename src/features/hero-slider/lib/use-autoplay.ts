"use client";

import { useReducedMotion } from "motion/react";
import { type FocusEvent, type PointerEvent, useEffect, useEffectEvent, useState } from "react";

const SLIDE_TIME = 7000;

type AutoplayOptions = {
  activeIndex: number;
  onNext: () => void;
};

// Changes the slide every 7 seconds.
// isPlaying: auto-play is switched on.
// isRunning: it is switched on and nothing is pausing it right now.
export function useAutoplay({ activeIndex, onNext }: AutoplayOptions) {
  const [isPlaying, setIsPlaying] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  const [hasKeyboardFocus, setHasKeyboardFocus] = useState(false);
  const [isTabHidden, setIsTabHidden] = useState(false);
  const reduceMotion = useReducedMotion();

  const isPaused = isHovered || hasKeyboardFocus || isTabHidden;
  const isRunning = isPlaying && !isPaused;

  const showNextSlide = useEffectEvent(onNext);

  useEffect(() => {
    if (reduceMotion) {
      setIsPlaying(false);
    }
  }, [reduceMotion]);

  useEffect(() => {
    function updateTabHidden() {
      setIsTabHidden(document.hidden);
    }

    updateTabHidden();
    document.addEventListener("visibilitychange", updateTabHidden);

    return () => {
      document.removeEventListener("visibilitychange", updateTabHidden);
    };
  }, []);

  // activeIndex is in the list so that every slide gets the full time.
  useEffect(() => {
    if (!isRunning) {
      return;
    }

    const timer = setTimeout(() => showNextSlide(), SLIDE_TIME);

    return () => clearTimeout(timer);
  }, [isRunning, activeIndex]);

  function stop() {
    setIsPlaying(false);
  }

  function toggle() {
    setIsPlaying((current) => !current);
  }

  // Put these on the slider element. A finger does not hover, so only
  // a mouse counts. A mouse click also gives focus, so only focus that
  // came from the keyboard counts.
  const pauseHandlers = {
    onPointerEnter(event: PointerEvent<HTMLElement>) {
      if (event.pointerType === "mouse") {
        setIsHovered(true);
      }
    },
    onPointerLeave() {
      setIsHovered(false);
    },
    onFocus(event: FocusEvent<HTMLElement>) {
      setHasKeyboardFocus(event.target.matches(":focus-visible"));
    },
    onBlur(event: FocusEvent<HTMLElement>) {
      const focusStaysInside = event.currentTarget.contains(event.relatedTarget);

      if (!focusStaysInside) {
        setHasKeyboardFocus(false);
      }
    },
  };

  return { isPlaying, isRunning, stop, toggle, pauseHandlers };
}
