import { ChevronLeft, ChevronRight } from "lucide-react";
import type { ReactNode } from "react";

type SliderArrowsProps = {
  onPrevious: () => void;
  onNext: () => void;
  // The slide buttons, shown between the two arrows.
  children: ReactNode;
};

const arrowClasses = [
  "grid size-11 shrink-0 place-items-center rounded-full",
  "transition-colors hover:bg-ink hover:text-white",
].join(" ");

export function SliderArrows({ onPrevious, onNext, children }: SliderArrowsProps) {
  return (
    <>
      <button
        type="button"
        aria-label="Previous slide"
        onClick={onPrevious}
        className={arrowClasses}
      >
        <ChevronLeft size={24} aria-hidden />
      </button>
      {children}
      <button
        type="button"
        aria-label="Next slide"
        onClick={onNext}
        className={arrowClasses}
      >
        <ChevronRight size={24} aria-hidden />
      </button>
    </>
  );
}
