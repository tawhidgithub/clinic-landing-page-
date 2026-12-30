import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";
import { classNames } from "@/lib/class-names";

const FADE_TIME = 0.3;

// Looks invisible, but is not 0 on purpose. With 0, the browser counts
// a doctor photo as "painted" only when auto-play shows it, and Google
// then measures the page as very slow (LCP).
const NEARLY_INVISIBLE = 0.001;

type SlideFrameProps = {
  label: string;
  isActive: boolean;
  className?: string;
  children: ReactNode;
};

// One slide. All slides share the same grid cell, so they are always
// as tall as the tallest one. "inert" keeps a hidden slide away from
// the Tab key, clicks and screen readers.
export function SlideFrame({ label, isActive, className, children }: SlideFrameProps) {
  const reduceMotion = useReducedMotion();
  const fadeTime = reduceMotion ? 0 : FADE_TIME;

  // The new slide fades in on top. The old one stays solid underneath
  // until that is done, so the white page never shows through.
  const variants = {
    active: {
      opacity: 1,
      transition: { duration: fadeTime },
    },
    hidden: {
      opacity: NEARLY_INVISIBLE,
      transition: { duration: 0, delay: fadeTime },
    },
  };

  return (
    <motion.div
      role="group"
      aria-roledescription="slide"
      aria-label={label}
      inert={!isActive}
      initial={false}
      animate={isActive ? "active" : "hidden"}
      variants={variants}
      className={classNames(
        "col-start-1 row-start-1 grid min-w-0",
        isActive && "z-10",
        className,
      )}
    >
      {children}
    </motion.div>
  );
}
