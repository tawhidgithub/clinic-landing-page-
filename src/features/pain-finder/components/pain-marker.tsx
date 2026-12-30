import { motion } from "motion/react";
import type { Point } from "../lib/pose";

type PainMarkerProps = {
  point: Point;
};

export function PainMarker({ point }: PainMarkerProps) {
  return (
    <g transform={`translate(${point.x} ${point.y})`}>
      <motion.circle
        r={16}
        fill="#e2487a"
        animate={{ scale: [1, 2.3], opacity: [0.45, 0] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: "easeOut" }}
      />
      <circle r={12} fill="#e2487a" stroke="#ffffff" strokeWidth={4} />
    </g>
  );
}
