"use client";

import { type BodyPoint, getPose } from "../lib/pose";
import { toLinePath, toSmoothShape } from "../lib/svg-path";
import { usePosture } from "../lib/use-posture";
import { PainMarker } from "./pain-marker";

type PostureFigureProps = {
  selectedId: BodyPoint;
};

const BODY = "#ffffff";
const FAR_LEG = "#c9e4f0";
const EDGE = "#a3cbdf";

export function PostureFigure({ selectedId }: PostureFigureProps) {
  const progress = usePosture(selectedId);
  const pose = getPose(progress);

  const heel = { x: pose.ankle.x - 2, y: pose.ankle.y + 16 };
  const toe = { x: pose.ankle.x + 46, y: pose.ankle.y + 19 };

  const legPath = toSmoothShape(pose.leg);
  const footPath = toLinePath([heel, toe]);
  const torsoPath = toSmoothShape(pose.torso);
  const neckPath = toLinePath([
    { x: pose.vertebrae[9].x + 10, y: pose.vertebrae[9].y },
    { x: pose.head.x - 6, y: pose.head.y + 14 },
  ]);
  const armPath = toLinePath([pose.shoulder, pose.elbow, pose.hand]);
  const headTransform = `translate(${pose.head.x} ${pose.head.y}) rotate(${pose.headAngle})`;

  return (
    <svg
      viewBox="60 60 300 580"
      aria-hidden="true"
      className="h-full w-auto overflow-visible"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <ellipse cx="200" cy="622" rx="105" ry="9" fill="#0d6795" opacity="0.16" />

      <g stroke={FAR_LEG} transform="translate(24 -5)">
        <path d={legPath} fill={FAR_LEG} />
        <path d={footPath} strokeWidth="24" />
      </g>

      <g stroke={BODY}>
        <path d={legPath} fill={BODY} />
        <path d={footPath} strokeWidth="25" />
        <path d={neckPath} strokeWidth="38" />
        <path d={torsoPath} fill={BODY} strokeWidth="8" />
      </g>

      <g transform={headTransform}>
        <path
          d="M-36 2 C-42 -34 -20 -54 6 -52 C28 -50 38 -36 37 -18 L45 0 C46 4 42 6 38 6 L38 20 C37 34 24 40 8 36 L-18 38 C-28 28 -34 16 -36 2 Z"
          fill={BODY}
        />
        <circle cx="22" cy="-10" r="3.4" fill="#10291a" />
        <path d="M24 17 Q30 19 36 16" stroke="#10291a" strokeWidth="2.6" />
      </g>

      {pose.vertebrae.map((bone, index) => {
        const width = 25 - index * 0.8;

        return (
          <rect
            key={index}
            x={-width / 2}
            y={-6.5}
            width={width}
            height={13}
            rx={5}
            fill="#0b671c"
            transform={`translate(${bone.x} ${bone.y}) rotate(${bone.angle})`}
          />
        );
      })}

      <path d={armPath} stroke={EDGE} strokeWidth="34" />
      <path d={armPath} stroke={BODY} strokeWidth="30" />

      <PainMarker point={pose.points[selectedId]} />
    </svg>
  );
}
