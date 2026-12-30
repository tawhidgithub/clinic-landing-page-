import styles from "./progress-ring.module.css";

// Fills up while the slide is on screen. The time in the CSS file must
// match SLIDE_TIME in use-autoplay.ts.
export function ProgressRing() {
  return (
    <svg viewBox="0 0 44 44" aria-hidden="true" className={styles.ring}>
      <circle cx="22" cy="22" r="20.5" pathLength="1" className={styles.line} />
    </svg>
  );
}
