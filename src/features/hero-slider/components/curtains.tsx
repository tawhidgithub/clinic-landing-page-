import { motion, useReducedMotion } from "motion/react";
import styles from "./curtains.module.css";

// How wide each half is once it is drawn aside (1 = closed).
const DRAWN_ASIDE = 0.04;

const openCurtain = {
  active: {
    scaleX: DRAWN_ASIDE,
    transition: { duration: 0.5, delay: 0.1, ease: [0.65, 0, 0.2, 1] as const },
  },
  hidden: {
    scaleX: 1,
    transition: { duration: 0, delay: 0.3 },
  },
};

const alwaysOpen = {
  active: { scaleX: DRAWN_ASIDE, transition: { duration: 0 } },
  hidden: { scaleX: DRAWN_ASIDE, transition: { duration: 0 } },
};

// The treatment room curtains. They open when SlideFrame, the parent,
// switches to "active".
export function Curtains() {
  const reduceMotion = useReducedMotion();
  const variants = reduceMotion ? alwaysOpen : openCurtain;

  return (
    <div aria-hidden="true" className={styles.curtains}>
      <motion.div variants={variants} className={styles.left} />
      <motion.div variants={variants} className={styles.right} />
    </div>
  );
}
