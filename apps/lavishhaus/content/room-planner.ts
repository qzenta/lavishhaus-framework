import type { PlanType } from "@/lib/fit";

/**
 * The starting numbers are ordinary example sizes so the drawing is never
 * empty. They are not the sizes of any Lavish Haus piece, and the page says so.
 */
export interface PlannerType {
  id: PlanType;
  label: string;
  /** Matches the "build your piece" helper, so the choices carry over. */
  briefType: string;
  collection: string;
  roomHint: string;
  widthLabel: string;
  depthLabel: string;
  heightLabel?: string;
  oppositeLabel?: string;
  corner?: boolean;
  example: { roomWidth: string; roomLength: string; width: string; depth: string; height: string; opposite: string };
}

export const plannerTypes: PlannerType[] = [
  {
    id: "bed",
    label: "Bed",
    briefType: "Bed or headboard",
    collection: "upholstered-beds",
    roomHint: "Width is the wall the headboard stands against.",
    widthLabel: "Bed width",
    depthLabel: "Bed length",
    corner: true,
    example: { roomWidth: "360", roomLength: "340", width: "152", depth: "188", height: "", opposite: "" },
  },
  {
    id: "dining",
    label: "Dining table",
    briefType: "Dining set",
    collection: "dining-sets",
    roomHint: "Leave out the space taken by a server or cabinets.",
    widthLabel: "Table length",
    depthLabel: "Table width",
    heightLabel: "Table height",
    example: { roomWidth: "420", roomLength: "340", width: "200", depth: "100", height: "", opposite: "" },
  },
  {
    id: "sofa",
    label: "Sofa",
    briefType: "Sofa or chair",
    collection: "sofas-and-seating",
    roomHint: "Width is the wall the sofa stands against.",
    widthLabel: "Sofa width",
    depthLabel: "Sofa depth",
    heightLabel: "Sofa height",
    oppositeLabel: "Depth of the unit opposite",
    corner: true,
    example: { roomWidth: "400", roomLength: "360", width: "220", depth: "95", height: "", opposite: "40" },
  },
  {
    id: "tv",
    label: "TV wall",
    briefType: "TV wall",
    collection: "tv-wall-units",
    roomHint: "Width is the TV wall itself.",
    widthLabel: "Unit width",
    depthLabel: "Unit depth",
    heightLabel: "Unit height",
    oppositeLabel: "Depth of the sofa opposite",
    corner: true,
    example: { roomWidth: "400", roomLength: "360", width: "280", depth: "40", height: "", opposite: "95" },
  },
  {
    id: "island",
    label: "Kitchen island",
    briefType: "Kitchen island",
    collection: "kitchen-islands",
    roomHint: "Measure the open floor between counters and walls, not the whole kitchen.",
    widthLabel: "Island length",
    depthLabel: "Island width",
    heightLabel: "Island height",
    example: { roomWidth: "440", roomLength: "320", width: "200", depth: "90", height: "", opposite: "" },
  },
];

/** South African mattress sizes in centimetres, for the bed's quick buttons. */
export const mattresses = [
  { name: "Single", width: "91", depth: "188" },
  { name: "Three-quarter", width: "107", depth: "188" },
  { name: "Double", width: "137", depth: "188" },
  { name: "Queen", width: "152", depth: "188" },
  { name: "King", width: "183", depth: "188" },
];

export const plannerSources = [
  {
    name: "Approved Document M, volume 1 (UK government)",
    href: "https://assets.publishing.service.gov.uk/government/uploads/system/uploads/attachment_data/file/540330/BR_PDF_AD_M1_2015_with_2016_amendments_V3.pdf",
    use: "75 cm clear beside and at the foot of a main bed.",
  },
  {
    name: "Kitchen Planning Guidelines (NKBA)",
    href: "https://kb.nkba.org/uploads/2022/05/Kitchen-Planning-Guidelines.pdf",
    use: "81, 91 and 112 cm behind a dining chair, 91 cm for a walkway, 107 or 122 cm to cook beside an island.",
  },
];

/** The planner page for a collection, where it has one. */
export const plannerHref = (collection: string) => {
  const type = collection === "bedroom-suites" ? "bed" : plannerTypes.find((t) => t.collection === collection)?.id;
  return type ? `/room-planner?for=${type}` : null;
};
