import { allPieces, type PieceRef } from "@/content/collections";
import { upholsteryStyles } from "@/content/upholstery";
import type { CatalogImage } from "@/types/catalog";

/**
 * Questions for the "build your piece" helper. Answers are the visitor's
 * wishes, never options we promise: what is possible is confirmed in the quote.
 */
export interface SizeField {
  label: string;
  /** Chips to choose from; without them the field is a number in centimetres. */
  options?: string[];
}

export interface BuilderType {
  id: string;
  label: string;
  collection: string;
  image: CatalogImage;
  looks: { name: string; image: CatalogImage }[];
  patterns: { name: string; image: CatalogImage }[];
  sizes: SizeField[];
  coverings: string[];
}

const piecesOf = (...slugs: string[]): PieceRef[] =>
  allPieces.filter(({ collection }) => slugs.includes(collection.slug));
const looksOf = (...slugs: string[]) =>
  piecesOf(...slugs).map(({ product }) => ({ name: product.name, image: product.images[0] }));
const patterns = upholsteryStyles.map(({ name, image }) => ({ name, image }));

// Standard South African mattress sizes, width x length.
export const mattressSizes = [
  "Single (91 x 188 cm)",
  "Three-quarter (107 x 188 cm)",
  "Double (137 x 188 cm)",
  "Queen (152 x 188 cm)",
  "King (183 x 188 cm)",
  "Extra length",
];

const upholstery = ["Velvet look", "Leather look", "Woven fabric look", "Not sure yet"];
const surfaces = ["Gloss", "Matt", "Wood look", "Marble look", "Not sure yet"];

const photo = (slug: string) => {
  const piece = allPieces.find(({ product }) => product.slug === slug);
  if (!piece) throw new Error(`Unknown piece: ${slug}`);
  return piece.product.images[0];
};

export const builderTypes: BuilderType[] = [
  {
    id: "bed",
    label: "Bed or headboard",
    collection: "upholstered-beds",
    image: photo("cognac-diamond-panel-bed"),
    looks: looksOf("upholstered-beds", "bedroom-suites"),
    patterns,
    sizes: [{ label: "Mattress size", options: mattressSizes }, { label: "Wall width" }, { label: "Ceiling height" }],
    coverings: upholstery,
  },
  {
    id: "tv-wall",
    label: "TV wall",
    collection: "tv-wall-units",
    image: photo("marble-effect-fluted-tv-wall"),
    looks: looksOf("tv-wall-units"),
    patterns: [],
    sizes: [{ label: "Wall width" }, { label: "Ceiling height" }, { label: "TV width" }],
    coverings: surfaces,
  },
  {
    id: "dining",
    label: "Dining set",
    collection: "dining-sets",
    image: photo("oval-dining-set-fluted-base"),
    looks: looksOf("dining-sets"),
    patterns: patterns.filter((p) => ["Button-tufted", "Vertical channels"].includes(p.name)),
    sizes: [
      { label: "Seats", options: ["4", "6", "8", "10 or more"] },
      { label: "Room length" },
      { label: "Room width" },
    ],
    coverings: upholstery,
  },
  {
    id: "seating",
    label: "Sofa or chair",
    collection: "sofas-and-seating",
    image: photo("chesterfield-sofa"),
    looks: looksOf("sofas-and-seating"),
    patterns: patterns.filter((p) => ["Deep-buttoned", "Button-tufted", "Vertical channels"].includes(p.name)),
    sizes: [{ label: "Seats", options: ["1", "2", "3", "4 or more", "Corner"] }, { label: "Space width" }, { label: "Space depth" }],
    coverings: upholstery,
  },
  {
    id: "table",
    label: "Coffee table or console",
    collection: "consoles-and-tables",
    image: photo("pebble-coffee-tables"),
    looks: looksOf("consoles-and-tables"),
    patterns: [],
    sizes: [{ label: "Space width" }, { label: "Space depth" }, { label: "Height" }],
    coverings: surfaces,
  },
  {
    id: "island",
    label: "Kitchen island",
    collection: "kitchen-islands",
    image: photo("fluted-kitchen-island"),
    looks: looksOf("kitchen-islands"),
    patterns: [],
    sizes: [{ label: "Space length" }, { label: "Space width" }],
    coverings: surfaces,
  },
  {
    id: "desk",
    label: "Desk",
    collection: "desks",
    image: photo("white-desk-drawer-pedestal"),
    looks: looksOf("desks"),
    patterns: [],
    sizes: [{ label: "Space width" }, { label: "Space depth" }],
    coverings: surfaces,
  },
  {
    id: "other",
    label: "Something else",
    collection: "bespoke-commissions",
    image: photo("built-in-led-tv-wall"),
    looks: [],
    patterns: [],
    sizes: [{ label: "Space width" }, { label: "Space depth" }, { label: "Space height" }],
    coverings: ["Velvet look", "Leather look", "Wood look", "Gloss", "Not sure yet"],
  },
];

export const colours = [
  { name: "Cream", swatch: "#efe6d2" },
  { name: "Beige", swatch: "#cbb596" },
  { name: "Brown", swatch: "#6b4531" },
  { name: "Grey", swatch: "#8b8a88" },
  { name: "Black", swatch: "#1c1a18" },
  { name: "White", swatch: "#fbfaf6" },
  { name: "Navy", swatch: "#1f2f57" },
  { name: "Green", swatch: "#3f4d3a" },
  { name: "Purple", swatch: "#46283f" },
  { name: "Open to ideas", swatch: "conic-gradient(#efe6d2 0 25%, #6b4531 0 50%, #1f2f57 0 75%, #3f4d3a 0)" },
];

export const spaceTypeChoices = [
  { label: "Home", value: "Residential" },
  { label: "Office or shop", value: "Commercial" },
  { label: "Guesthouse or hotel", value: "Hospitality" },
  { label: "Other", value: "Other" },
];
