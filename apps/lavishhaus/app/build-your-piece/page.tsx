import type { Metadata } from "next";

import { CtaSection } from "@/components/shared/cta-section";
import { PageBand } from "@/components/shared/page-band";
import { PieceBuilder } from "@/components/shared/piece-builder";
import { builderTypes } from "@/content/builder";
import { catalogImage } from "@/lib/catalog-image";

export const metadata: Metadata = {
  title: "Build Your Piece",
  description:
    "Choose a bed, TV wall, dining set or custom piece, then the pattern, size and colour you like, and send it to Lavish Haus for a no-obligation quote.",
  alternates: { canonical: "/build-your-piece" },
};

export default function BuildYourPiecePage() {
  return (
    <>
      <PageBand
        breadcrumbs={[{ name: "Build your piece", href: "/build-your-piece" }]}
        eyebrow="Quote helper"
        title="Build your piece"
        description="Five short steps. Skip anything you're not sure about."
      />
      <div className="bg-sand">
        <div className="mx-auto max-w-7xl px-5 py-6 sm:px-6 lg:px-8 lg:py-12">
          <PieceBuilder types={builderTypes} />
        </div>
      </div>
      <CtaSection
        title="Rather see it first?"
        description="Browse the pieces by room, or arrange a visit to the showroom."
        image={catalogImage("bed-honeycomb-timber", "")}
        primaryCta={{ label: "Browse rooms", href: "/collections" }}
        secondaryCta={{ label: "Visit the showroom", href: "/showroom" }}
      />
    </>
  );
}
