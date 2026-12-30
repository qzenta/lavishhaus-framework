import { detailImage } from "@/lib/catalog-image";
import type { CatalogImage } from "@/types/catalog";

/**
 * Upholstery styles that can be seen in the client's own photographs. Names
 * describe the pattern only: no fabric, leather or foam claims
 * (docs/lavishhaus-facts.md).
 */
export interface UpholsteryStyle {
  slug: string;
  name: string;
  /** What the pattern looks like, in one plain line. */
  note: string;
  image: CatalogImage;
  /** The photographed piece the close-up comes from. */
  collectionSlug: string;
  productSlug: string;
}

export const upholsteryStyles: UpholsteryStyle[] = [
  {
    slug: "diamond-panels",
    name: "Diamond panels",
    note: "Padded panels in a repeating diamond.",
    image: detailImage("diamond-panels", "Close-up of a champagne headboard with padded diamond panels"),
    collectionSlug: "upholstered-beds",
    productSlug: "champagne-diamond-tufted-bed",
  },
  {
    slug: "vertical-channels",
    name: "Vertical channels",
    note: "Tall, rounded channels, side by side.",
    image: detailImage("vertical-channels", "Close-up of a headboard with tall vertical upholstered channels"),
    collectionSlug: "bedroom-suites",
    productSlug: "grey-gloss-suite-gold-inlay",
  },
  {
    slug: "faceted",
    name: "Faceted",
    note: "Irregular angled panels, like cut stone.",
    image: detailImage("faceted", "Close-up of a beige headboard with irregular faceted panels"),
    collectionSlug: "upholstered-beds",
    productSlug: "faceted-panel-headboard-bed",
  },
  {
    slug: "chevron",
    name: "Chevron",
    note: "Channels that meet in a V.",
    image: detailImage("chevron", "Close-up of a deep green headboard with chevron channelling"),
    collectionSlug: "upholstered-beds",
    productSlug: "green-chevron-headboard-bed",
  },
  {
    slug: "honeycomb",
    name: "Honeycomb",
    note: "Small six-sided cells across the board.",
    image: detailImage("honeycomb", "Close-up of a taupe headboard in a honeycomb pattern"),
    collectionSlug: "upholstered-beds",
    productSlug: "honeycomb-headboard-timber-frame",
  },
  {
    slug: "wide-panels",
    name: "Wide panels",
    note: "Large stretched panels, wall to wall.",
    image: detailImage("cognac-panels", "Close-up of a cognac headboard with large stretched panels"),
    collectionSlug: "upholstered-beds",
    productSlug: "cognac-diamond-panel-bed",
  },
  {
    slug: "square-panels",
    name: "Square panels",
    note: "A calm, even grid.",
    image: detailImage("square-panels", "Close-up of a pale grey headboard made of square padded panels"),
    collectionSlug: "upholstered-beds",
    productSlug: "grey-square-panel-bed",
  },
  {
    slug: "horizontal-channels",
    name: "Horizontal channels",
    note: "Long channels running across the wall.",
    image: detailImage("horizontal-channels", "Close-up of an ivory wall panel with horizontal channels above a navy headboard"),
    collectionSlug: "upholstered-beds",
    productSlug: "navy-bed-channel-wall-panel",
  },
  {
    slug: "button-tufted",
    name: "Button-tufted",
    note: "Pulled in with buttons, for chairs and headboards.",
    image: detailImage("button-tufted", "Close-up of a beige button-tufted dining chair back with stud trim"),
    collectionSlug: "dining-sets",
    productSlug: "upholstered-dining-chairs",
  },
  {
    slug: "deep-buttoned",
    name: "Deep-buttoned",
    note: "The classic Chesterfield back.",
    image: detailImage("deep-buttoned", "Close-up of a deep-buttoned brown Chesterfield sofa"),
    collectionSlug: "sofas-and-seating",
    productSlug: "chesterfield-sofa",
  },
];
