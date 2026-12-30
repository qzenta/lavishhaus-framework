import type { Metadata } from "next";
import Image from "next/image";
import { MessageSquare, PencilRuler, Ruler, Truck } from "lucide-react";

import { Hero } from "@/components/shared/hero";
import { SectionHeading } from "@/components/shared/section-heading";
import { MotionClip } from "@/components/shared/motion-clip";
import { CtaSection } from "@/components/shared/cta-section";
import { StyleTile } from "@/components/shared/style-tile";
import { upholsteryStyles } from "@/content/upholstery";
import { catalogImage } from "@/lib/catalog-image";

export const metadata: Metadata = {
  title: "Craftsmanship: Our Process",
  description:
    "How a Lavish Haus piece goes from enquiry to delivery: consultation, specification, manufacture by MicWood Furnitures, and placement.",
  alternates: { canonical: "/craftsmanship" },
};

// Process only — no material certifications, joinery claims or timelines
// until the client confirms them (docs/lavishhaus-facts.md F-06, F-07, F-21).
const processStages = [
  {
    icon: MessageSquare,
    step: "01",
    title: "Consultation",
    description:
      "Every order starts with a conversation about your space, how you use it and the look you're after. Photos, sketches and measurements all help.",
  },
  {
    icon: PencilRuler,
    step: "02",
    title: "Specification",
    description:
      "We agree the size, shape, covering and finish with you, and confirm it in a written quote before anything is made.",
  },
  {
    icon: Ruler,
    step: "03",
    title: "Manufacture",
    description:
      "Your piece is made to your specification by MicWood Furnitures, our manufacturing partner.",
  },
  {
    icon: Truck,
    step: "04",
    title: "Delivery & Placement",
    description: "Delivery and placement are arranged with you and confirmed in your quote.",
  },
];

const flutedImage = catalogImage(
  "coffee-tables-pebble",
  "Black gloss coffee tables on fluted pedestal bases"
);

export default function CraftsmanshipPage() {
  return (
    <>
      <Hero
        eyebrow="Our process"
        title="Made to your specification"
        description="From the first conversation to placement in your home: how a Lavish Haus piece comes together."
        image={catalogImage("bed-grey-channel-mirror", "Grey channel-tufted headboard between mirrored slat panels with a bolster bench")}
        breadcrumbs={[{ name: "Craftsmanship", href: "/craftsmanship" }]}
      />

      <section className="bg-sand">
        <div className="mx-auto max-w-7xl px-5 py-10 sm:px-6 lg:px-8 lg:py-16">
          <SectionHeading eyebrow="From brief to delivery" title="How your piece comes to life" />
          <ol className="mt-6 grid grid-cols-1 gap-3 sm:gap-4 md:grid-cols-2 lg:grid-cols-4">
            {processStages.map((stage) => (
              <li key={stage.step} className="flex gap-4 border-l-2 border-gold bg-card p-5 lg:flex-col lg:border-t-2 lg:border-l-0 lg:p-6">
                <div className="flex size-12 shrink-0 items-center justify-center bg-cocoa">
                  <stage.icon className="size-6 text-gold-muted" strokeWidth={1.5} aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-semibold tracking-widest text-walnut uppercase">
                    Step {stage.step}
                  </p>
                  <h3 className="mt-0.5 font-heading text-xl text-charcoal">{stage.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                    {stage.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="tufted border-t-2 border-gold/60 bg-cocoa">
        <div className="mx-auto max-w-7xl px-5 py-10 sm:px-6 lg:px-8 lg:py-16">
          <div className="grid gap-6 lg:grid-cols-2 lg:items-center lg:gap-14">
            <div className="relative -mx-5 aspect-4/3 overflow-hidden bg-warm-black sm:mx-0 lg:order-2">
              <MotionClip
                name="patterns"
                description="A moving look at four headboards, from the stitching to the full board: diamond panels, faceted, chevron and horizontal channels"
              />
            </div>
            <SectionHeading
              tone="dark"
              eyebrow="In the detail"
              title="The patterns, close up"
              description="Upholstery and finishes you'll see across the range, each cut from a photo of a real piece."
            />
          </div>
          <ul className="mt-7 grid grid-cols-2 gap-x-4 gap-y-7 md:grid-cols-3 lg:grid-cols-5">
            {upholsteryStyles.map((style) => (
              <li key={style.slug}>
                <StyleTile style={style} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-warm-black lg:grid lg:grid-cols-2">
        <div className="relative aspect-4/3 overflow-hidden lg:order-2 lg:aspect-auto lg:min-h-[420px]">
          <Image
            src={flutedImage.src}
            alt={flutedImage.alt}
            fill
            placeholder="blur"
            blurDataURL={flutedImage.blurDataURL}
            sizes="(min-width: 1024px) 50vw, 100vw"
            style={{ objectPosition: flutedImage.position }}
            className="object-cover"
          />
        </div>
        <div className="fluted flex items-center border-t-2 border-gold/60 px-5 py-9 sm:px-6 lg:border-t-0 lg:px-14">
          <SectionHeading
            tone="dark"
            eyebrow="Tables and consoles"
            title="Fluted and gloss finishes"
            description="Fluted fronts and pedestals with gloss tops on consoles, coffee tables and dining tables."
          />
        </div>
      </section>

      <CtaSection
        title="Have something specific in mind?"
        description="Share a photo, a sketch or your measurements and we'll talk you through the options."
        image={catalogImage("bed-cognac-panel", "")}
        primaryCta={{ label: "Build your piece", href: "/build-your-piece" }}
        secondaryCta={{ label: "Browse Collections", href: "/collections" }}
      />
    </>
  );
}
