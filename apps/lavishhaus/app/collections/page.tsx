import type { Metadata } from "next";

import { CategoryCard } from "@/components/shared/category-card";
import { CollectionGrid } from "@/components/shared/collection-grid";
import { CustomTile } from "@/components/shared/custom-tile";
import { CtaSection } from "@/components/shared/cta-section";
import { PageBand } from "@/components/shared/page-band";
import { SectionHeading } from "@/components/shared/section-heading";
import { visibleCategories } from "@/content/categories";
import { PieceCard } from "@/components/shared/piece-card";
import { PieceFilter } from "@/components/shared/piece-filter";
import { allPieces, collections, type PieceRef } from "@/content/collections";
import { catalogImage } from "@/lib/catalog-image";

export const metadata: Metadata = {
  title: "Furniture Collections",
  description:
    "Browse Lavish Haus furniture by room: upholstered beds, bedroom suites, TV walls, consoles, dining sets, kitchen islands, desks and custom furniture made by MicWood Furnitures.",
  alternates: { canonical: "/collections" },
};

// Deal the pieces out one collection at a time, so the first rows show the whole range.
const mixed: PieceRef[] = (() => {
  const queues = collections.map((collection) =>
    allPieces.filter((piece) => piece.collection.slug === collection.slug)
  );
  const order: PieceRef[] = [];
  while (order.length < allPieces.length) {
    for (const queue of queues) {
      const next = queue.shift();
      if (next) order.push(next);
    }
  }
  return order;
})();

export default function CollectionsPage() {
  return (
    <>
      <PageBand
        breadcrumbs={[{ name: "Collections", href: "/collections" }]}
        eyebrow="Furniture collections"
        title="Browse by room"
        description="Explore the range by space, or start a custom enquiry for something made around your room."
      />
      <section className="bg-sand">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-3 px-5 py-8 sm:gap-4 sm:px-6 lg:grid-cols-3 lg:px-8 lg:py-14">
          {visibleCategories.map((category) => (
            <CategoryCard key={category.slug} category={category} />
          ))}
        </div>
      </section>
      <section id="pieces" className="scroll-mt-20 border-t-2 border-gold/60 bg-clay">
        <div className="mx-auto max-w-7xl px-5 py-10 sm:px-6 lg:px-8 lg:py-16">
          <SectionHeading eyebrow="See everything" title="Every piece, by room" />
          <div className="mt-5">
            <PieceFilter
              filler={<CustomTile />}
              groups={visibleCategories
                .filter((category) => allPieces.some((p) => p.collection.categorySlug === category.slug))
                .map((category) => ({ id: category.slug, label: category.name }))}
              items={mixed.map((piece) => ({
                id: piece.product.slug,
                group: piece.collection.categorySlug,
                card: <PieceCard piece={piece} compact sizes="(min-width: 1024px) 22vw, 50vw" />,
              }))}
            />
          </div>
        </div>
      </section>
      <section className="border-t-2 border-gold/60 bg-sand">
        <div className="mx-auto max-w-7xl px-5 py-10 sm:px-6 lg:px-8 lg:py-16">
          <SectionHeading eyebrow="By type" title="Every collection" />
          <div className="mt-6">
            <CollectionGrid collections={collections} />
          </div>
        </div>
      </section>
      <CtaSection
        title="Don't see it here?"
        description="Send a photo, a sketch or your measurements and we'll talk you through the options."
        image={catalogImage("tv-marble-01", "")}
        primaryCta={{ label: "Start a custom enquiry", href: "/quote?collection=bespoke-commissions" }}
        secondaryCta={{ label: "Contact Us", href: "/contact" }}
      />
    </>
  );
}
