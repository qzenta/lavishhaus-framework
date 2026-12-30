import type { Metadata } from "next";

import { CtaSection } from "@/components/shared/cta-section";
import { PageBand } from "@/components/shared/page-band";
import { RoomPlanner } from "@/components/shared/room-planner";
import { SectionHeading } from "@/components/shared/section-heading";
import { plannerSources, plannerTypes } from "@/content/room-planner";
import { catalogImage } from "@/lib/catalog-image";

export const metadata: Metadata = {
  title: "Room Planner: Will It Fit?",
  description:
    "Free room planner. Type in your room and the size of a bed, sofa, TV wall, dining table or kitchen island, and see the walking space drawn to scale.",
  alternates: { canonical: "/room-planner" },
};

const tips = [
  { title: "Measure the floor, then the wall", text: "Skirting boards, window sills and radiators can take a few centimetres off the space." },
  { title: "Open every door and drawer", text: "Check that room doors, cupboards and drawers still open once the piece is in place." },
  { title: "Follow the way in", text: "Measure the narrowest door, passage, stair or lift between the street and the room." },
];

export default async function RoomPlannerPage({ searchParams }: { searchParams: Promise<{ for?: string }> }) {
  const wanted = (await searchParams).for;
  const start = plannerTypes.find((t) => t.id === wanted)?.id ?? "bed";

  return (
    <>
      <PageBand
        breadcrumbs={[{ name: "Room planner", href: "/room-planner" }]}
        eyebrow="Free tool"
        title="Will it fit?"
        description="Type in your room and the piece. The drawing shows the walking space that's left."
      />
      <div className="bg-sand">
        <div className="mx-auto max-w-7xl px-5 py-6 sm:px-6 lg:px-8 lg:py-12">
          <RoomPlanner key={start} start={start} />
        </div>
      </div>

      <section className="fluted border-y-2 border-gold/60 bg-charcoal">
        <div className="mx-auto max-w-7xl px-5 py-10 sm:px-6 lg:px-8 lg:py-16">
          <SectionHeading tone="dark" eyebrow="Before you order" title="Three checks a drawing can't make" />
          <ol className="mt-6 grid gap-3 md:grid-cols-3 md:gap-5">
            {tips.map((tip, index) => (
              <li key={tip.title} className="flex gap-4 border-t-2 border-gold bg-warm-black/60 p-5 md:block">
                <span aria-hidden="true" className="font-heading text-3xl leading-none text-gold">{index + 1}</span>
                <div>
                  <h3 className="font-heading text-lg text-ivory md:mt-3">{tip.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-ivory/80">{tip.text}</p>
                </div>
              </li>
            ))}
          </ol>
          <div className="mt-8 border-l-2 border-gold/60 pl-4 text-sm leading-relaxed text-ivory/80">
            <p className="font-medium text-ivory">Where the comfort figures come from</p>
            <ul className="mt-1.5 space-y-1.5">
              {plannerSources.map((source) => (
                <li key={source.href}>
                  <a href={source.href} target="_blank" rel="noopener noreferrer" className="text-gold-muted underline underline-offset-4 hover:text-ivory">
                    {source.name}
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                  : {source.use}
                </li>
              ))}
            </ul>
            <p className="mt-1.5">They are guides, not rules. Go over the final measurements with us before you order.</p>
          </div>
        </div>
      </section>

      <CtaSection
        title="Found the right size?"
        description="Pick the pattern, colour and finish next."
        image={catalogImage("bed-champagne-diamond", "")}
        primaryCta={{ label: "Build your piece", href: "/build-your-piece" }}
        secondaryCta={{ label: "Browse rooms", href: "/collections" }}
      />
    </>
  );
}
