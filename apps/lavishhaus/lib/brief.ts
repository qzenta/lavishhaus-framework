// Turns the choices in the "build your piece" helper into the words the
// showroom receives. Pure (no aliases, no React) so `node --test` can cover it.

export interface Brief {
  /** Plain name of the kind of piece, e.g. "Bed or headboard". */
  type: string;
  collection: string;
  /** Name of the photographed piece the visitor picked as a starting point. */
  like: string;
  pattern: string;
  /** Label and value pairs, in the order they were asked. */
  sizes: { label: string; value: string }[];
  colour: string;
  covering: string;
  spaceType: string;
  budgetRange: string;
  neededBy: string;
  notes: string;
}

export const emptyBrief: Brief = {
  type: "",
  collection: "",
  like: "",
  pattern: "",
  sizes: [],
  colour: "",
  covering: "",
  spaceType: "",
  budgetRange: "",
  neededBy: "",
  notes: "",
};

/** The filled-in choices only, as label and value. */
export function briefLines(brief: Brief): [string, string][] {
  const lines: [string, string][] = [
    ["Piece", brief.type],
    ["Similar to", brief.like],
    ["Pattern", brief.pattern],
    ...brief.sizes.map(({ label, value }): [string, string] => [label, value]),
    ["Colour", brief.colour],
    ["Covering or finish", brief.covering],
    ["For", brief.spaceType],
    ["Budget", brief.budgetRange],
    ["Needed by", brief.neededBy],
    ["Notes", brief.notes],
  ];
  return lines.map(([label, value]): [string, string] => [label, value.trim()]).filter(([, value]) => value !== "");
}

/** The quote form has its own fields for space type and budget. */
export function briefMessage(brief: Brief): string {
  return briefLines(brief)
    .filter(([label]) => label !== "For" && label !== "Budget")
    .map(([label, value]) => `${label}: ${value}`)
    .join("\n")
    .slice(0, 2000);
}

export function briefWhatsapp(brief: Brief): string {
  const lines = briefLines(brief).map(([label, value]) => `${label}: ${value}`);
  return ["Hi Lavish Haus, I'd like a quote.", ...lines, "I'll add photos of my room."].join("\n").slice(0, 1800);
}

export const BRIEF_KEY = "lh-brief";

/** Reads a stored brief defensively: storage can hold anything. */
export function parseBrief(raw: string | null): Brief | null {
  if (!raw) return null;
  try {
    const data: unknown = JSON.parse(raw);
    if (!data || typeof data !== "object") return null;
    const record = data as Record<string, unknown>;
    const text = (key: keyof Brief) => (typeof record[key] === "string" ? (record[key] as string).slice(0, 1000) : "");
    const sizes = Array.isArray(record.sizes)
      ? record.sizes
          .filter((s): s is { label: string; value: string } => typeof s?.label === "string" && typeof s?.value === "string")
          .slice(0, 8)
      : [];
    const brief: Brief = {
      type: text("type"),
      collection: text("collection"),
      like: text("like"),
      pattern: text("pattern"),
      sizes,
      colour: text("colour"),
      covering: text("covering"),
      spaceType: text("spaceType"),
      budgetRange: text("budgetRange"),
      neededBy: text("neededBy"),
      notes: text("notes"),
    };
    return brief.type ? brief : null;
  } catch {
    return null;
  }
}
