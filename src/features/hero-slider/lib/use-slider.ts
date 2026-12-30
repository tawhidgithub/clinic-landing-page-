"use client";

import { useState } from "react";

// Remembers which slide is showing. After the last slide it goes
// back to the first one, and the other way round.
export function useSlider(slideCount: number) {
  const [activeIndex, setActiveIndex] = useState(0);

  function goTo(index: number) {
    setActiveIndex(index);
  }

  function goToNext() {
    setActiveIndex((current) => (current + 1) % slideCount);
  }

  function goToPrevious() {
    setActiveIndex((current) => (current - 1 + slideCount) % slideCount);
  }

  return { activeIndex, goTo, goToNext, goToPrevious };
}
