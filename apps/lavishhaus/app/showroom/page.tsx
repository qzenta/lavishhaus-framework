import type { Metadata } from "next";
import { CalendarClock, MapPin, MessageCircle, Navigation } from "lucide-react";

import { Hero } from "@/components/shared/hero";
import { ContactTiles } from "@/components/shared/contact-tiles";
import { PieceCard } from "@/components/shared/piece-card";
import { Rail } from "@/components/shared/rail";
import { SectionHeading } from "@/components/shared/section-heading";
import { Button } from "@/components/ui/button";
import { catalogImage } from "@/lib/catalog-image";
import { getPiece } from "@/content/collections";
import { directionsHref, mapsQuery, whatsappHref } from "@/lib/contact-links";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Showroom",
  description:
    "The Lavish Haus showroom at 635 Ontdekkers Road, Delarey, Randburg. Contact us to arrange a visit and see pieces in person.",
  alternates: { canonical: "/showroom" },
};

// No photograph of the showroom itself exists yet (docs/lavishhaus-assets.md).
// These pieces were photographed on the showroom floor.
const floorPieces = (
  [
    ["upholstered-beds", "faceted-panel-headboard-bed"],
    ["upholstered-beds", "champagne-diamond-tufted-bed"],
    ["upholstered-beds", "green-chevron-headboard-bed"],
    ["bedroom-suites", "grey-gloss-suite-gold-inlay"],
    ["upholstered-beds", "grey-channel-bed-mirror-panels"],
    ["bedroom-suites", "arch-headboard-bed-six-drawer-dresser"],
  ] as const
)
  .map(([collection, piece]) => getPiece(collection, piece))
  .filter((piece) => piece !== undefined);

export default function ShowroomPage() {
  const { showroom } = siteConfig;
  const address = `${showroom.streetAddress}, ${showroom.addressLocality}, ${showroom.addressRegion} ${showroom.postalCode}`;

  return (
    <div>
      <Hero
        eyebrow="Visit us"
        title="The Lavish Haus Showroom"
        description="See pieces, coverings and finishes in person before you commit."
        image={catalogImage("suite-grey-lacquer-01", "Grey gloss bedroom suite with channel-tufted headboard on the showroom floor")}
        breadcrumbs={[{ name: "Showroom", href: "/showroom" }]}
      />

      <section className="bg-sand">
        <div className="mx-auto max-w-7xl px-5 py-8 sm:px-6 lg:px-8 lg:py-14">
          <div className="border-t-2 border-gold bg-card lg:grid lg:grid-cols-2">
            <div className="p-5 sm:p-8 lg:p-10">
              <h2 className="font-heading text-2xl text-charcoal">Plan your visit</h2>
              <div className="mt-4 flex items-start gap-3">
                <MapPin className="mt-1 size-5 shrink-0 text-walnut" aria-hidden="true" />
                <address className="not-italic">
                  <p className="font-medium text-charcoal">{showroom.name}</p>
                  <p className="text-muted-foreground">{address}</p>
                </address>
              </div>
              <div className="mt-4 flex items-start gap-3">
                <CalendarClock className="mt-1 size-5 shrink-0 text-walnut" aria-hidden="true" />
                <div>
                  <p className="font-medium text-charcoal">Visiting</p>
                  <p className="text-muted-foreground">{showroom.visitNote}</p>
                </div>
              </div>
              <div className="mt-6 grid grid-cols-1 gap-3 sm:flex">
                <Button asChild className="h-12 rounded-none bg-charcoal px-6 text-ivory hover:bg-warm-black">
                  <a
                    href={whatsappHref("Hi Lavish Haus, I'd like to arrange a showroom visit.")}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <MessageCircle className="size-4" aria-hidden="true" />
                    Arrange a visit
                    <span className="sr-only"> on WhatsApp (opens in a new tab)</span>
                  </a>
                </Button>
                <Button asChild variant="outline" className="h-12 rounded-none border-charcoal/40 bg-transparent px-6">
                  <a href={directionsHref} target="_blank" rel="noopener noreferrer">
                    <Navigation className="size-4" aria-hidden="true" />
                    Get directions
                    <span className="sr-only"> (opens Google Maps in a new tab)</span>
                  </a>
                </Button>
              </div>
            </div>
            {/* The address sits behind the map, so there is no blank box while it loads. */}
            <div className="tufted relative flex min-h-80 items-center justify-center bg-cocoa p-8 text-center text-ivory">
              <p>
                <MapPin className="mx-auto mb-2 size-7 text-gold" aria-hidden="true" />
                {address}
              </p>
              <iframe
                title="Map showing the Lavish Haus showroom on Ontdekkers Road, Randburg"
                src={`https://www.google.com/maps?q=${mapsQuery}&output=embed`}
                className="absolute inset-0 h-full w-full"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="border-t-2 border-gold/60 bg-clay">
        <div className="mx-auto max-w-7xl px-5 py-10 sm:px-6 lg:px-8 lg:py-16">
          <SectionHeading
            eyebrow="On the floor"
            title="Photographed in the showroom"
            description="If you'd like to see one in particular, ask us before you travel."
          />
          <Rail label="Photographed in the showroom" className="mt-6">
            {floorPieces.map((piece) => (
              <li key={piece.product.slug} className="w-[74%] shrink-0 snap-start sm:w-72">
                <PieceCard piece={piece} sizes="(min-width: 640px) 288px, 74vw" />
              </li>
            ))}
          </Rail>
        </div>
      </section>

      <section className="tufted border-t-2 border-gold/60 bg-cocoa">
        <div className="mx-auto max-w-7xl px-5 py-10 sm:px-6 lg:px-8 lg:py-14">
          <SectionHeading tone="dark" eyebrow="Before you come" title="Talk to us first" />
          <div className="mt-6">
            <ContactTiles whatsappText="Hi Lavish Haus, I'd like to arrange a showroom visit." />
          </div>
        </div>
      </section>
    </div>
  );
}
