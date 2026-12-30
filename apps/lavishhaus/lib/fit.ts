// The sums behind the room planner. Pure, so `node --test` can cover them.
// All measurements are whole centimetres.
//
// Where the comfort figures come from (rounded to the nearest centimetre):
// - Beds: UK Approved Document M, volume 1, M4(2): 750 mm clear at both sides
//   and the foot of the main bed.
// - Dining, walkways, islands and doors: NKBA Kitchen Planning Guidelines:
//   32 in behind a seated diner, 36 in to edge past, 44 in to walk past,
//   36 in walkway, 42 / 48 in work aisle for one / more cooks, 32 in door.
export const FIT = {
  besideBed: 75,
  chairOnly: 81,
  edgePast: 91,
  walkPast: 112,
  walkway: 91,
  aisleOneCook: 107,
  aisleTwoCooks: 122,
} as const;

export type PlanType = "bed" | "dining" | "sofa" | "tv" | "island";
export type Level = "good" | "tight" | "no";

export interface PlanInput {
  type: PlanType;
  roomWidth: number;
  roomLength: number;
  /** Along the room's width. */
  width: number;
  /** Along the room's length. */
  depth: number;
  /** Depth of whatever stands on the wall opposite, 0 for nothing. */
  opposite?: number;
  /** Pushed into the corner instead of centred. */
  corner?: boolean;
}

export interface Check {
  label: string;
  gap: number;
  level: Level;
  text: string;
}

export interface Plan {
  /** Top left corner of the piece in the room. */
  x: number;
  y: number;
  left: number;
  right: number;
  top: number;
  bottom: number;
  level: Level;
  checks: Check[];
}

const worst = (levels: Level[]): Level =>
  levels.includes("no") ? "no" : levels.includes("tight") ? "tight" : "good";

function bedGap(label: string, gap: number): Check {
  if (gap < 0) return { label, gap, level: "no", text: `${-gap} cm too big for the room.` };
  return gap >= FIT.besideBed
    ? { label, gap, level: "good", text: "Easy to walk around and make the bed." }
    : { label, gap, level: "tight", text: `Under the ${FIT.besideBed} cm guide, so it will feel snug.` };
}

function walkwayGap(label: string, gap: number): Check {
  if (gap < 0) return { label, gap, level: "no", text: `${-gap} cm too deep for the room.` };
  return gap >= FIT.walkway
    ? { label, gap, level: "good", text: "Enough for a comfortable walkway." }
    : { label, gap, level: "tight", text: `Under the ${FIT.walkway} cm guide for a walkway.` };
}

function wallFit(room: number, width: number): Check {
  const gap = room - width;
  return gap < 0
    ? { label: "Along the wall", gap, level: "no", text: `${-gap} cm wider than the wall.` }
    : { label: "Along the wall", gap, level: "good", text: gap === 0 ? "Fills the wall exactly." : "It fits, with this much wall to spare." };
}

function diningGap(label: string, gap: number): Check {
  if (gap < 0) return { label, gap, level: "no", text: "The table is bigger than the room." };
  if (gap >= FIT.walkPast) return { label, gap, level: "good", text: "People can walk past someone who is seated." };
  if (gap >= FIT.edgePast) return { label, gap, level: "good", text: "People can edge past someone who is seated." };
  if (gap >= FIT.chairOnly) return { label, gap, level: "good", text: "Room to sit, but not to pass behind the chair." };
  return { label, gap, level: "tight", text: `Under the ${FIT.chairOnly} cm guide for a seated person. Chairs may be hard to pull out.` };
}

function aisleGap(label: string, gap: number): Check {
  if (gap < 0) return { label, gap, level: "no", text: "The island is bigger than the floor space." };
  if (gap >= FIT.aisleTwoCooks) return { label, gap, level: "good", text: "Room for more than one person cooking." };
  if (gap >= FIT.aisleOneCook) return { label, gap, level: "good", text: "Room for one person cooking." };
  if (gap >= FIT.walkway) return { label, gap, level: "tight", text: "Fine to walk through, narrow to cook in." };
  return { label, gap, level: "tight", text: `Under the ${FIT.walkway} cm guide for a walkway.` };
}

export function planRoom(input: PlanInput): Plan {
  const { type, roomWidth, roomLength, width, depth, opposite = 0, corner = false } = input;
  const middle = type === "dining" || type === "island";
  const x = corner && !middle ? 0 : Math.floor((roomWidth - width) / 2);
  const y = middle ? Math.floor((roomLength - depth) / 2) : 0;
  const left = x;
  const right = roomWidth - width - x;
  const top = y;
  const bottom = roomLength - depth - y;

  const checks: Check[] = [];
  if (type === "bed") {
    if (corner) checks.push(bedGap("Beside the bed", right));
    else checks.push(bedGap("Each side of the bed", left));
    checks.push(bedGap("At the foot", bottom));
  } else if (type === "dining") {
    checks.push(diningGap("Left and right of the table", left), diningGap("At the other two sides", top));
  } else if (type === "island") {
    checks.push(aisleGap("Left and right of the island", left), aisleGap("At the other two sides", top));
  } else {
    checks.push(wallFit(roomWidth, width), walkwayGap(opposite ? "Between the two" : "In front of it", bottom - opposite));
  }
  return { x, y, left, right, top, bottom, checks, level: worst(checks.map((c) => c.level)) };
}

/** A piece goes straight through when its narrowest side is narrower than the opening. */
export function doorCheck(door: number, sides: number[]): Check {
  const narrowest = Math.min(...sides);
  const gap = door - narrowest;
  return gap > 0
    ? { label: "Through the door", gap, level: "good", text: `Its narrowest side is ${narrowest} cm, so it goes through straight on.` }
    : { label: "Through the door", gap, level: "tight", text: `Its narrowest side is ${narrowest} cm. Ask us how it would be brought in.` };
}

/** Whole centimetres between 1 and 2000, or null while a field is empty or wrong. */
export function readCm(value: string): number | null {
  if (!/^\d{1,4}$/.test(value.trim())) return null;
  const n = Number(value);
  return n >= 1 && n <= 2000 ? n : null;
}
