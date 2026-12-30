import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Ruler } from "lucide-react";

import { HeroSlider, type HeroSlide } from "@/components/shared/hero-slider";
import { SectionHeading } from "@/components/shared/section-heading";
import { CategoryCard } from "@/components/shared/category-card";
import { PieceCard } from "@/components/shared/piece-card";
import { ProcessTimeline } from "@/components/shared/process-timeline";
import { BrandPillars } from "@/components/shared/brand-pillars";
import { CtaSection } from "@/components/shared/cta-section";
import { Rail } from "@/components/shared/rail";
import { StyleTile } from "@/components/shared/style-tile";
import { Button } from "@/components/ui/button";
import { visibleCategories } from "@/content/categories";
import { getCollectionBySlug, getPiece, pieceHref } from "@/content/collections";
import { processSteps } from "@/content/process";
import { upholsteryStyles } from "@/content/upholstery";
import { catalogImage } from "@/lib/catalog-image";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: { absolute: `${siteConfig.name} | Statement Furniture, Johannesburg` },
  description: siteConfig.description,
  alternates: { canonical: "/" },
};

const slidePieces: [collection: string, piece: string][] = [
  ["upholstered-beds", "navy-bed-channel-wall-panel"],
  ["tv-wall-units", "marble-effect-fluted-tv-wall"],
  ["dining-sets", "oval-dining-set-fluted-base"],
  ["consoles-and-tables", "pebble-coffee-tables"],
];

// One from each part of the range, so the row shows more than beds.
const pickedPieces: [collection: string, piece: string][] = [
  ["upholstered-beds", "cognac-diamond-panel-bed"],
  ["tv-wall-units", "marble-effect-fluted-tv-wall"],
  ["dining-sets", "oval-dining-set-fluted-base"],
  ["sofas-and-seating", "chesterfield-sofa"],
  ["bedroom-suites", "grey-gloss-suite-gold-inlay"],
  ["consoles-and-tables", "pebble-coffee-tables"],
  ["kitchen-islands", "fluted-kitchen-island"],
  ["upholstered-beds", "green-chevron-headboard-bed"],
];

const resolve = (list: [string, string][]) =>
  list.map(([collection, piece]) => getPiece(collection, piece)).filter((p) => p !== undefined);

const slides: HeroSlide[] = resolve(slidePieces).map((piece) => ({
  image: piece.product.images[0],
  label: piece.product.name,
  href: pieceHref(piece),
}));

const bespokeImage = catalogImage(
  "tv-led-01",
  "Built-in light grey TV wall unit with LED-lit floating shelves and a glass display cabinet"
);

export default function HomePage() {
  const bespoke = getCollectionBySlug("bespoke-commissions");

  return (
    <>
      <HeroSlider
        eyebrow="Johannesburg showroom"
        title="Statement furniture, made for your home."
        description="Upholstered beds, TV walls, dining sets and bespoke pieces, quoted for your space."
        slides={slides}
        primaryCta={{ label: "Browse rooms", href: "/collections" }}
        secondaryCta={{ label: "Get a quote", href: "/quote" }}
      />

      <BrandPillars />

      <section className="bg-sand">
        <div className="mx-auto max-w-7xl px-5 py-10 sm:px-6 lg:px-8 lg:py-16">
          <div className="flex items-end justify-between gap-4">
            <SectionHeading eyebrow="Shop by room" title="Find the right piece" />
            <Link
              href="/collections"
              className="hidden shrink-0 items-center gap-2 text-sm font-medium text-charcoal underline-offset-4 hover:underline sm:inline-flex"
            >
              All collections
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
          <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
            {visibleCategories.map((category) => (
              <CategoryCard key={category.slug} category={category} />
            ))}
          </div>
        </div>
      </section>

      <section className="tufted border-y-2 border-gold/60 bg-cocoa">
        <div className="mx-auto max-w-7xl px-5 py-10 sm:px-6 lg:px-8 lg:py-16">
          <SectionHeading
            tone="dark"
            eyebrow="Upholstery, close up"
            title="Pick the pattern first"
            description="Every close-up is cut from a photo of a real piece. Tap one to see the whole thing."
          />
          <Rail label="Upholstery patterns" tone="dark" className="mt-6">
            {upholsteryStyles.map((style) => (
              <li key={style.slug} className="w-[58%] shrink-0 snap-start sm:w-56">
                <StyleTile style={style} />
              </li>
            ))}
          </Rail>
        </div>
      </section>

      <section className="bg-clay">
        <div className="mx-auto max-w-7xl px-5 py-10 sm:px-6 lg:px-8 lg:py-16">
          <SectionHeading
            eyebrow="From the range"
            title="Pieces worth living with"
            description="Photographed in the showroom, the workshop and finished homes."
          />
          <Rail label="Pieces from the range" className="mt-6">
            {resolve(pickedPieces).map((piece) => (
              <li key={piece.product.slug} className="w-[74%] shrink-0 snap-start sm:w-72">
                <PieceCard piece={piece} sizes="(min-width: 640px) 288px, 74vw" />
              </li>
            ))}
          </Rail>
        </div>
      </section>

      {bespoke ? (
        <section className="bg-warm-black lg:grid lg:grid-cols-2">
          <div className="relative aspect-4/3 overflow-hidden bg-cocoa sm:aspect-video lg:aspect-auto lg:min-h-[520px]">
            <Image
              src={bespokeImage.src}
              alt={bespokeImage.alt}
              fill
              placeholder="blur"
              blurDataURL={bespokeImage.blurDataURL}
              sizes="(min-width: 1024px) 50vw, 100vw"
              style={{ objectPosition: bespokeImage.position }}
              className="object-cover"
            />
          </div>
          <div className="fluted flex flex-col justify-center border-t-2 border-gold/60 px-5 py-9 sm:px-6 lg:border-t-0 lg:border-l-2 lg:px-14 lg:py-16">
            <SectionHeading tone="dark" eyebrow="Custom furniture" title="Designed around your space" />
            <p className="mt-4 max-w-lg leading-relaxed text-ivory/85">{bespoke.description}</p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <Button
                asChild
                className="h-12 rounded-none bg-gold px-6 text-warm-black hover:bg-gold-muted"
              >
                <Link href="/build-your-piece">Build your piece</Link>
              </Button>
              <Button
                asChild
                variant="outline"
                className="h-12 rounded-none border-ivory/50 bg-transparent px-6 text-ivory hover:bg-ivory/10 hover:text-ivory"
              >
                <Link href="/collections/custom-furniture/bespoke-commissions">See custom work</Link>
              </Button>
            </div>
          </div>
        </section>
      ) : null}

      <section className="tufted border-t-2 border-gold/60 bg-charcoal">
        <div className="mx-auto max-w-7xl px-5 py-10 sm:px-6 lg:px-8 lg:py-16">
          <SectionHeading tone="dark" eyebrow="How it works" title="From first enquiry to final placement" />
          <div className="mt-7 lg:mt-10">
            <ProcessTimeline steps={processSteps} />
          </div>
          <Link
            href="/room-planner"
            className="group mt-8 flex items-center gap-4 border-l-4 border-gold bg-gold/15 p-4 text-ivory hover:bg-gold/25 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold sm:p-6"
          >
            <Ruler className="size-8 shrink-0 text-gold" strokeWidth={1.5} aria-hidden="true" />
            <span className="flex-1">
              <span className="block font-heading text-xl">Will it fit your room?</span>
              <span className="mt-1 block text-sm leading-relaxed text-ivory/85">
                Type in your measurements and see the walking space drawn to scale.
              </span>
            </span>
            <ArrowRight className="size-5 shrink-0 text-gold transition-transform group-hover:translate-x-1" aria-hidden="true" />
          </Link>
        </div>
      </section>

      <CtaSection
        title="Ready to furnish your space?"
        description="Tell us what you're looking for and we'll prepare a no-obligation quote."
        image={catalogImage("dining-black-fluted", "")}
        primaryCta={{ label: "Request a Quote", href: "/quote" }}
        secondaryCta={{ label: "Contact Us", href: "/contact" }}
      />
    </>
  );
}
