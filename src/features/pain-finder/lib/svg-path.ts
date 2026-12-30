import type { Point } from "./pose";

function format(point: Point) {
  return `${point.x.toFixed(1)} ${point.y.toFixed(1)}`;
}

function middle(first: Point, second: Point): Point {
  return {
    x: (first.x + second.x) / 2,
    y: (first.y + second.y) / 2,
  };
}

// Straight lines from point to point.
export function toLinePath(points: Point[]) {
  return `M${points.map(format).join(" L")}`;
}

// A smooth closed shape that passes between the points.
export function toSmoothShape(points: Point[]) {
  const lastPoint = points[points.length - 1];
  const start = middle(lastPoint, points[0]);

  const curves = points.map((point, index) => {
    const nextPoint = points[(index + 1) % points.length];
    return `Q${format(point)} ${format(middle(point, nextPoint))}`;
  });

  return `M${format(start)} ${curves.join(" ")} Z`;
}
