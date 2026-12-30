import type { Metadata } from "next";
import Image from "next/image";
import { MessageCircle, PenTool, ReceiptText } from "lucide-react";

import { Hero } from "@/components/shared/hero";
import { FeatureCard } from "@/components/shared/feature-card";
import { PieceCard } from "@/components/shared/piece-card";
import { Rail } from "@/components/shared/rail";
import { SectionHeading } from "@/components/shared/section-heading";
import { CtaSection } from "@/components/shared/cta-section";
import { getPiece } from "@/content/collections";
import { catalogImage } from "@/lib/catalog-image";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "About Us: Our Story",
  description:
    "Lavish Haus is the furniture showroom and customer-facing brand of MicWood Furnitures, offering statement beds, TV walls, dining sets and bespoke pieces in Johannesburg.",
  alternates: { canonical: "/about" },
};

// Copy limited to facts on file (docs/lavishhaus-facts.md F-01, F-16, F-19).
const workshopImage = catalogImage(
  "dining-chairs-tufted",
  "Beige upholstered dining chairs with button-tufted backs in the workshop"
);

const ways = [
  {
    icon: PenTool,
    title: "Adjusted or fully bespoke",
    description:
      "Many of the pieces on this site can be adjusted in size, covering or finish, and we take on fully bespoke work too.",
  },
  {
    icon: ReceiptText,
    title: "Quoted for your piece",
    description:
      "Tell us what you're looking for and we'll prepare a no-obligation quote for your specification.",
  },
  {
    icon: MessageCircle,
    title: "Talk to us your way",
    description: "Request a quote online, call us, or send photos and ideas on WhatsApp.",
  },
];

const statementPieces = (
  [
    ["upholstered-beds", "champagne-diamond-tufted-bed"],
    ["tv-wall-units", "built-in-led-tv-wall"],
    ["dining-sets", "eight-seater-table-rose-gold-legs"],
    ["consoles-and-tables", "floating-fluted-console"],
    ["kitchen-islands", "fluted-kitchen-island"],
  ] as const
)
  .map(([collection, piece]) => getPiece(collection, piece))
  .filter((piece) => piece !== undefined);

export default function AboutPage() {
  return (
    <div>
      <Hero
        eyebrow="Our story"
        title="About Lavish Haus"
        description="A furniture showroom brand, with MicWood Furnitures behind every piece."
        image={catalogImage("bed-faceted-02", "Bed with an oversized beige faceted-panel headboard on the showroom floor")}
        breadcrumbs={[{ name: "About", href: "/about" }]}
      />

      <section className="bg-sand">
        <div className="mx-auto grid max-w-7xl gap-7 px-5 py-9 sm:px-6 lg:grid-cols-2 lg:gap-14 lg:px-8 lg:py-16">
          <div className="space-y-4 text-lg leading-relaxed text-charcoal">
            <p className="font-heading text-2xl leading-snug sm:text-3xl">
              It&apos;s where you come to see the pieces, talk through what your space needs and
              choose what {siteConfig.manufacturer} will make for you.
            </p>
            <p>
              Lavish Haus is a furniture showroom and the customer-facing brand of{" "}
              {siteConfig.manufacturer}. Our range centres on statement pieces: upholstered beds
              with tall, tailored headboards, feature TV walls, dining sets, consoles and kitchen
              islands.
            </p>
          </div>
          <ul className="space-y-3">
            {ways.map((way) => (
              <li key={way.title}>
                <FeatureCard {...way} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-warm-black lg:grid lg:grid-cols-2">
        <div className="relative aspect-4/3 overflow-hidden lg:aspect-auto lg:min-h-[460px]">
          <Image
            src={workshopImage.src}
            alt={workshopImage.alt}
            fill
            placeholder="blur"
            blurDataURL={workshopImage.blurDataURL}
            sizes="(min-width: 1024px) 50vw, 100vw"
            style={{ objectPosition: "50% 24%" }}
            className="object-cover"
          />
        </div>
        <div className="fluted flex items-center border-t-2 border-gold/60 px-5 py-9 sm:px-6 lg:border-t-0 lg:border-l-2 lg:px-14">
          <SectionHeading
            tone="dark"
            eyebrow="The manufacturer"
            title={`Made by ${siteConfig.manufacturer}`}
            description={`Lavish Haus pieces are made by ${siteConfig.manufacturer}, our manufacturing partner. For custom work, we agree the details with you before anything is made.`}
          />
        </div>
      </section>

      <section className="bg-clay">
        <div className="mx-auto max-w-7xl px-5 py-10 sm:px-6 lg:px-8 lg:py-16">
          <SectionHeading eyebrow="What we do" title="Statement pieces" />
          <Rail label="Statement pieces" className="mt-6">
            {statementPieces.map((piece) => (
              <li key={piece.product.slug} className="w-[74%] shrink-0 snap-start sm:w-72">
                <PieceCard piece={piece} sizes="(min-width: 640px) 288px, 74vw" />
              </li>
            ))}
          </Rail>
        </div>
      </section>

      <CtaSection
        title="See it in person"
        description="Contact us to arrange a showroom visit, or start with a quote request."
        image={catalogImage("suite-grey-lacquer-01", "")}
        primaryCta={{ label: "Visit the Showroom", href: "/showroom" }}
        secondaryCta={{ label: "Request a Quote", href: "/quote" }}
      />
    </div>
  );
}
