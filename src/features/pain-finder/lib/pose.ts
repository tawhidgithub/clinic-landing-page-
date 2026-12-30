// Works out where each part of the figure sits.
// progress 0 = slouched, progress 1 = standing straight.

export type Point = {
  x: number;
  y: number;
};

export type BodyPoint = "jaw" | "neck" | "shoulder" | "back" | "knee" | "ankle";

type Vertebra = Point & {
  angle: number;
};

// One level of the leg: how wide it is behind and in front.
type LegLevel = {
  center: Point;
  back: number;
  front: number;
};

const ANKLE: Point = { x: 176, y: 592 };
const SHIN_LENGTH = 112;
const THIGH_LENGTH = 116;
const VERTEBRA_LENGTH = 18.5;

// Lean of each vertebra in degrees, from the hips up to the neck.
const slouchedSpine = [-14, -8, 0, 9, 18, 26, 32, 37, 41, 45, 46, 42];
const straightSpine = [9, 7, 3, -2, -5, -7, -6, -3, 2, 7, 10, 9];

function mix(from: number, to: number, progress: number) {
  return from + (to - from) * progress;
}

// Moves up from a point. A positive angle leans towards the front.
function moveUp(start: Point, length: number, angle: number): Point {
  const radians = (angle * Math.PI) / 180;

  return {
    x: start.x + Math.sin(radians) * length,
    y: start.y - Math.cos(radians) * length,
  };
}

// Moves sideways from a vertebra. A positive distance goes to the front.
function moveForward(bone: Vertebra, distance: number): Point {
  const radians = (bone.angle * Math.PI) / 180;

  return {
    x: bone.x + Math.cos(radians) * distance,
    y: bone.y + Math.sin(radians) * distance,
  };
}

// Body width in front of and behind each vertebra, hips to shoulders.
const frontWidths = [52, 54, 54, 53, 54, 57, 60, 60, 54, 38];
const backWidths = [30, 25, 20, 18, 18, 19, 20, 20, 19, 17];

function getTorsoOutline(vertebrae: Vertebra[], hip: Point) {
  const front = frontWidths.map((width, index) => {
    return moveForward(vertebrae[index], width);
  });
  const back = backWidths.map((width, index) => {
    return moveForward(vertebrae[index], -width);
  });

  const pelvisFront = { x: hip.x + 47, y: hip.y + 20 };
  const pelvisBack = { x: hip.x - 33, y: hip.y + 22 };

  return [pelvisFront, ...front, ...back.reverse(), pelvisBack];
}

function pointBetween(from: Point, to: Point, amount: number): Point {
  return {
    x: mix(from.x, to.x, amount),
    y: mix(from.y, to.y, amount),
  };
}

function getLegOutline(hip: Point, knee: Point) {
  const levels: LegLevel[] = [
    { center: { x: hip.x + 6, y: hip.y - 4 }, back: 34, front: 38 },
    { center: pointBetween(hip, knee, 0.4), back: 29, front: 36 },
    { center: pointBetween(hip, knee, 0.85), back: 21, front: 28 },
    { center: pointBetween(knee, ANKLE, 0.12), back: 20, front: 26 },
    { center: pointBetween(knee, ANKLE, 0.4), back: 25, front: 20 },
    { center: pointBetween(knee, ANKLE, 0.8), back: 15, front: 16 },
    { center: { x: ANKLE.x, y: ANKLE.y + 14 }, back: 14, front: 16 },
  ];

  const front = levels.map((level) => ({
    x: level.center.x + level.front,
    y: level.center.y,
  }));
  const back = levels.map((level) => ({
    x: level.center.x - level.back,
    y: level.center.y,
  }));

  return [...front, ...back.reverse()];
}

function getSpine(hip: Point, progress: number) {
  const vertebrae: Vertebra[] = [];
  let current = hip;

  slouchedSpine.forEach((slouchedAngle, index) => {
    const angle = mix(slouchedAngle, straightSpine[index], progress);
    const next = moveUp(current, VERTEBRA_LENGTH, angle);

    vertebrae.push({
      x: (current.x + next.x) / 2,
      y: (current.y + next.y) / 2,
      angle,
    });

    current = next;
  });

  return { vertebrae, top: current };
}

export function getPose(progress: number) {
  const knee = moveUp(ANKLE, SHIN_LENGTH, mix(15, 1, progress));
  const hip = moveUp(knee, THIGH_LENGTH, mix(-17, -1, progress));
  const { vertebrae, top } = getSpine(hip, progress);

  const headAngle = mix(30, 0, progress);
  const head = moveUp(top, 38, mix(48, 17, progress));

  const shoulder = moveForward(vertebrae[7], 31);
  const elbow = moveUp(shoulder, -84, mix(-14, -3, progress));
  const hand = moveUp(elbow, -78, mix(-28, -20, progress));

  const headRadians = (headAngle * Math.PI) / 180;
  const jaw: Point = {
    x: head.x + Math.cos(headRadians) * 24 - Math.sin(headRadians) * 22,
    y: head.y + Math.sin(headRadians) * 24 + Math.cos(headRadians) * 22,
  };

  const points: Record<BodyPoint, Point> = {
    jaw,
    neck: vertebrae[10],
    shoulder,
    back: vertebrae[2],
    knee,
    ankle: ANKLE,
  };

  return {
    ankle: ANKLE,
    vertebrae,
    torso: getTorsoOutline(vertebrae, hip),
    leg: getLegOutline(hip, knee),
    head,
    headAngle,
    shoulder,
    elbow,
    hand,
    points,
  };
}
