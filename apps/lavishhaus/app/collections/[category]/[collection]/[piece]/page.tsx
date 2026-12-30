import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, MessageCircle, Phone } from "lucide-react";

import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { CtaSection } from "@/components/shared/cta-section";
import { PieceCard } from "@/components/shared/piece-card";
import { PieceGallery } from "@/components/shared/piece-gallery";
import { QuoteBar } from "@/components/shared/quote-bar";
import { QuoteNotes } from "@/components/shared/quote-notes";
import { Rail } from "@/components/shared/rail";
import { SectionHeading } from "@/components/shared/section-heading";
import { ShareButton } from "@/components/shared/share-button";
import { Button } from "@/components/ui/button";
import { getCategoryBySlug } from "@/content/categories";
import {
  allPieces,
  getPiece,
  getRelatedPieces,
  pieceHref,
  pieceQuoteHref,
} from "@/content/collections";
import { getQuoteNotes } from "@/content/quote-notes";
import { plannerHref } from "@/content/room-planner";
import { upholsteryStyles } from "@/content/upholstery";
import { siteConfig } from "@/config/site";
import { telHref, whatsappHref } from "@/lib/contact-links";
import { piecePageJsonLd } from "@/lib/structured-data";

type Params = Promise<{ category: string; collection: string; piece: string }>;

export const dynamicParams = false;

export function generateStaticParams() {
  return allPieces.map(({ collection, product }) => ({
    category: collection.categorySlug,
    collection: collection.slug,
    piece: product.slug,
  }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { collection, piece: slug } = await params;
  const piece = getPiece(collection, slug);
  if (!piece) return {};
  const { product } = piece;
  return {
    title: product.name,
    description: `${product.shortDescription} Ask Lavish Haus for a quote in your size and covering.`,
    alternates: { canonical: pieceHref(piece) },
    openGraph: {
      title: `${product.name} | ${siteConfig.name}`,
      description: product.shortDescription,
      images: product.images.map((image) => ({
        url: image.src,
        width: image.width,
        height: image.height,
        alt: image.alt,
      })),
    },
  };
}

export default async function PiecePage({ params }: { params: Params }) {
  const { category: categorySlug, collection: collectionSlug, piece: slug } = await params;
  const piece = getPiece(collectionSlug, slug);
  const category = getCategoryBySlug(categorySlug);
  if (!piece || !category || piece.collection.categorySlug !== category.slug) notFound();

  const { collection, product } = piece;
  const url = `${siteConfig.url}${pieceHref(piece)}`;
  const quoteHref = pieceQuoteHref(piece);
  const askHref = whatsappHref(`Hi Lavish Haus, I'd like to ask about the ${product.name} (${url}).`);
  // The close-up cut from this piece's own photo, where there is one.
  const closeUps = upholsteryStyles.filter((style) => style.productSlug === product.slug);
  const images = [...product.images, ...closeUps.map((style) => style.image)];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            piecePageJsonLd({
              name: product.name,
              description: product.shortDescription,
              url,
              images: product.images.map((image) => image.src),
              collection: { name: collection.name, url: `${siteConfig.url}/collections/${category.slug}/${collection.slug}` },
            })
          ),
        }}
      />

      <div className="tufted border-b-2 border-gold/60 bg-cocoa">
        <div className="mx-auto max-w-7xl px-5 py-3 sm:px-6 lg:px-8">
          <Breadcrumbs
            tone="dark"
            items={[
              { name: "Collections", href: "/collections" },
              { name: category.name, href: `/collections/${category.slug}` },
              { name: collection.name, href: `/collections/${category.slug}/${collection.slug}` },
              { name: product.name, href: pieceHref(piece) },
            ]}
          />
        </div>
      </div>

      <section className="bg-sand">
        <div className="mx-auto max-w-7xl sm:px-6 sm:py-8 lg:grid lg:grid-cols-12 lg:gap-10 lg:px-8 lg:py-12">
          <div className="lg:col-span-7">
            <PieceGallery images={images} name={product.name} />
          </div>
          <div className="px-5 pt-6 pb-8 sm:px-0 lg:col-span-5 lg:pt-0 lg:pb-0">
            <div className="lg:sticky lg:top-24 lg:border-t-2 lg:border-gold lg:bg-card lg:p-8">
              <p className="text-xs font-medium tracking-[0.2em] text-walnut uppercase">{collection.name}</p>
              <h1 className="mt-2 font-heading text-3xl leading-tight text-charcoal sm:text-4xl">{product.name}</h1>
              <p className="mt-3 text-lg leading-relaxed text-charcoal">{product.shortDescription}</p>

              <div id="piece-actions" className="mt-5 grid grid-cols-2 gap-3">
                <Button asChild className="h-13 rounded-none bg-charcoal px-3 text-ivory hover:bg-warm-black">
                  <Link href={quoteHref}>
                    Get a quote
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </Link>
                </Button>
                <Button asChild className="h-13 rounded-none bg-[#25D366] px-3 text-warm-black hover:bg-[#1fbd5a]">
                  <a href={askHref} target="_blank" rel="noopener noreferrer">
                    <MessageCircle className="size-5" aria-hidden="true" />
                    WhatsApp
                    <span className="sr-only"> about the {product.name} (opens in a new tab)</span>
                  </a>
                </Button>
              </div>
              <div className="mt-2 flex flex-wrap items-center justify-between gap-x-5">
                <a
                  href={telHref}
                  className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-walnut underline-offset-4 hover:underline"
                >
                  <Phone className="size-4" aria-hidden="true" />
                  {siteConfig.contact.phone}
                </a>
                <ShareButton title={`${product.name} | ${siteConfig.name}`} url={url} />
              </div>

              <p className="mt-4 border-l-2 border-gold bg-clay/60 p-4 text-sm leading-relaxed text-charcoal">
                The price depends on your size, covering and finish, so each piece is quoted for you.
                There&apos;s no obligation.
              </p>
            </div>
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

      <section className="border-t-2 border-gold/60 bg-clay">
        <div className="mx-auto max-w-7xl px-5 py-10 sm:px-6 lg:px-8 lg:py-14">
          <div className="flex items-end justify-between gap-4">
            <SectionHeading eyebrow="Goes with it" title="You may also like" />
            <Link
              href={`/collections/${category.slug}`}
              className="hidden shrink-0 items-center gap-2 text-sm font-medium text-charcoal underline-offset-4 hover:underline sm:inline-flex"
            >
              All {category.name.toLowerCase()} pieces
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
          <Rail label="Related pieces" className="mt-6">
            {getRelatedPieces(piece).map((related) => (
              <li key={related.product.slug} className="w-[62%] shrink-0 snap-start sm:w-64">
                <PieceCard piece={related} sizes="(min-width: 640px) 256px, 62vw" compact />
              </li>
            ))}
          </Rail>
        </div>
      </section>

      <CtaSection
        title="Want it a little different?"
        description="Another size, colour or covering, or a one-off for your space. Tell us what you have in mind."
        image={product.images[product.images.length - 1]}
        primaryCta={{ label: "Get a quote", href: quoteHref }}
        secondaryCta={{ label: "Visit the showroom", href: "/showroom" }}
      />
      <QuoteBar watch="piece-actions" name={product.name} quoteHref={quoteHref} whatsappHref={askHref} />
    </>
  );
}
