import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MessageCircle } from "lucide-react";

import { Hero } from "@/components/shared/hero";
import { Button } from "@/components/ui/button";
import { GalleryLightbox } from "@/components/shared/gallery-lightbox";
import { GridFillers } from "@/components/shared/custom-tile";
import { PieceCard } from "@/components/shared/piece-card";
import { QuoteBar } from "@/components/shared/quote-bar";
import { QuoteNotes } from "@/components/shared/quote-notes";
import { CollectionGrid } from "@/components/shared/collection-grid";
import { SectionHeading } from "@/components/shared/section-heading";
import { CtaSection } from "@/components/shared/cta-section";
import { getCategoryBySlug } from "@/content/categories";
import {
  allPieces,
  collections,
  getCollectionBySlug,
  getRelatedCollections,
  pieceHref,
} from "@/content/collections";
import { getQuoteNotes } from "@/content/quote-notes";
import { plannerHref } from "@/content/room-planner";
import { siteConfig } from "@/config/site";
import { whatsappHref } from "@/lib/contact-links";
import { collectionPageJsonLd } from "@/lib/structured-data";

export function generateStaticParams() {
  return collections.map((collection) => ({
    category: collection.categorySlug,
    collection: collection.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string; collection: string }>;
}): Promise<Metadata> {
  const { collection: collectionSlug } = await params;
  const collection = getCollectionBySlug(collectionSlug);

  if (!collection) return {};

  return {
    title: collection.name,
    description: collection.description,
    alternates: { canonical: `/collections/${collection.categorySlug}/${collection.slug}` },
    openGraph: {
      title: `${collection.name} | ${siteConfig.name}`,
      description: collection.description,
      images: [collection.heroImage.src],
    },
  };
}

export default async function CollectionDetailPage({
  params,
}: {
  params: Promise<{ category: string; collection: string }>;
}) {
  const { category: categorySlug, collection: collectionSlug } = await params;
  const collection = getCollectionBySlug(collectionSlug);
  const category = getCategoryBySlug(categorySlug);

  if (!collection || !category || collection.categorySlug !== category.slug) {
    notFound();
  }

  const relatedCollections = getRelatedCollections(collection);
  const path = `/collections/${collection.categorySlug}/${collection.slug}`;
  const url = `${siteConfig.url}${path}`;
  const quoteHref = `/quote?collection=${collection.slug}`;
  const askHref = whatsappHref(`Hi Lavish Haus, I'd like to enquire about ${collection.name} (${url}).`);
  const pieces = allPieces.filter((piece) => piece.collection.slug === collection.slug);

  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            collectionPageJsonLd({
              name: collection.name,
              description: collection.description,
              url,
              image: collection.heroImage.src,
              items: collection.products.map((p) => ({
                url: `${siteConfig.url}${pieceHref({ collection, product: p })}`,
                name: p.name,
                description: p.shortDescription,
                image: p.images[0].src,
              })),
            })
          ),
        }}
      />

      <Hero
        eyebrow={category.name}
        title={collection.name}
        description={collection.tagline}
        image={collection.heroImage}
        breadcrumbs={[
          { name: "Collections", href: "/collections" },
          { name: category.name, href: `/collections/${category.slug}` },
          { name: collection.name, href: path },
        ]}
      />

      <section className="bg-sand">
        <div className="mx-auto max-w-7xl px-5 py-8 sm:px-6 lg:px-8 lg:py-14">
          <div className="lg:grid lg:grid-cols-3 lg:gap-10">
            <p className="max-w-3xl text-lg leading-relaxed text-charcoal lg:col-span-2">
              {collection.description}
            </p>
            <div id="collection-actions" className="mt-5 grid grid-cols-2 gap-3 self-start lg:mt-0">
              <Button asChild className="h-12 rounded-none bg-charcoal px-3 text-ivory hover:bg-warm-black">
                <Link href={quoteHref}>Get a quote</Link>
              </Button>
              <Button asChild className="h-12 rounded-none bg-[#25D366] px-3 text-warm-black hover:bg-[#1fbd5a]">
                <a href={askHref} target="_blank" rel="noopener noreferrer">
                  <MessageCircle className="size-5" aria-hidden="true" />
                  WhatsApp
                  <span className="sr-only"> about {collection.name} (opens in a new tab)</span>
                </a>
              </Button>
            </div>
          </div>

          <h2 className="mt-8 font-heading text-2xl text-charcoal">
            {pieces.length > 0 ? "Pieces in this collection" : "Recent work"}
          </h2>
          <div className="mt-4">
            {pieces.length > 0 ? (
              <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3">
                {pieces.map((piece) => (
                  <PieceCard key={piece.product.slug} piece={piece} compact />
                ))}
                <GridFillers count={pieces.length} />
              </div>
            ) : (
              <GalleryLightbox images={collection.gallery} />
            )}
          </div>
        </div>
      </section>

      <section className="fluted border-t-2 border-gold/60 bg-charcoal">
        <div className="mx-auto max-w-7xl px-5 py-10 sm:px-6 lg:px-8 lg:py-14">
          <SectionHeading tone="dark" eyebrow="Before you ask" title="Get the right quote first time" />
          <div className="mt-6">
            <QuoteNotes notes={getQuoteNotes(collection.slug)} planner={plannerHref(collection.slug)} />
          </div>
        </div>
      </section>

      {relatedCollections.length > 0 ? (
        <section className="border-t-2 border-gold/60 bg-clay">
          <div className="mx-auto max-w-7xl px-5 py-10 sm:px-6 lg:px-8 lg:py-14">
            <SectionHeading eyebrow="Goes with it" title="You may also like" />
            <div className="mt-6">
              <CollectionGrid collections={relatedCollections} />
            </div>
          </div>
        </section>
      ) : null}

      <CtaSection
        title="Have a question first?"
        description="Read our FAQs, or get in touch by phone, email or WhatsApp."
        image={collection.heroImage}
        primaryCta={{ label: "View FAQs", href: "/faqs" }}
        secondaryCta={{ label: "Contact Us", href: "/contact" }}
      />
      <QuoteBar watch="collection-actions" name={collection.name} quoteHref={quoteHref} whatsappHref={askHref} />
    </div>
  );
}
