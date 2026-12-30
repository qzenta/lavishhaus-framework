/**
 * What to measure and mention for each kind of piece. These are questions for
 * the visitor, not promises: nothing here says what a piece costs, how long it
 * takes or what it is made of (docs/lavishhaus-facts.md).
 */
export interface QuoteNotes {
  measure: string[];
  mention: string[];
}

const access = "The narrowest door, passage or stair on the way in";

const notes: Record<string, QuoteNotes> = {
  "tv-wall-units": {
    measure: ["The full width and height of the wall", "Your TV's width, and where the plugs are", access],
    mention: ["Shelving, display or closed storage", "The colour and finish of the room"],
  },
  "consoles-and-tables": {
    measure: ["The width and depth you can spare", "The height of the sofa or wall behind it", access],
    mention: ["Wall-mounted or standing", "Gloss, plain or fluted"],
  },
  "sofas-and-seating": {
    measure: ["The wall or space it will sit against", "How many people should fit", access],
    mention: ["The covering and colour you like", "Children, pets or heavy daily use"],
  },
  "upholstered-beds": {
    measure: ["Your mattress size", "The wall width and ceiling height behind the bed", access],
    mention: ["The pattern, covering and colour you like", "Bedside pedestals or a bench to match"],
  },
  "bedroom-suites": {
    measure: ["Your mattress size", "The wall behind the bed and the wall for the chest", access],
    mention: ["Which pieces you need: bed, pedestals, chest or bench", "The colour of the room"],
  },
  "dining-sets": {
    measure: ["The length and width of the room", "How many people you seat most days", access],
    mention: ["Chairs, a bench, or both", "The covering and colour you like"],
  },
  "kitchen-islands": {
    measure: ["The floor space between your counters", "Where the plugs, water and gas are", access],
    mention: ["Seating, storage or a hob on the island", "The colour of your cabinets"],
  },
  desks: {
    measure: ["The wall or corner it will go in", "What must stand on it", access],
    mention: ["Drawers or open space underneath", "The colour of the room"],
  },
};

const general: QuoteNotes = {
  measure: ["The space it will go in", access],
  mention: ["The look you like", "Photos of the room"],
};

export const getQuoteNotes = (collectionSlug: string) => notes[collectionSlug] ?? general;
