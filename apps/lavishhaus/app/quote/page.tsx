import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Camera, MessageCircle, Palette, Ruler } from "lucide-react";

import { Button } from "@/components/ui/button";
import { CtaSection } from "@/components/shared/cta-section";
import { PageBand } from "@/components/shared/page-band";
import { BriefQuoteForm } from "@/components/shared/brief-quote-form";
import { QuoteForm } from "@/components/shared/quote-form";
import { getCollectionBySlug } from "@/content/collections";
import { catalogImage } from "@/lib/catalog-image";
import { whatsappHref } from "@/lib/contact-links";

export const metadata: Metadata = {
  title: "Request a Quote",
  description:
    "Request a no-obligation quote for any Lavish Haus collection or a custom furniture commission.",
  alternates: { canonical: "/quote" },
};

const helps = [
  { icon: Ruler, title: "Sizes", text: "The wall, the space or the mattress size, in centimetres if you can." },
  { icon: Palette, title: "Look", text: "The colour, covering or finish you have in mind." },
  { icon: Camera, title: "Photos", text: "Your room, or a piece you like. WhatsApp is easiest for these." },
];

export default async function QuotePage({
  searchParams,
}: {
  searchParams: Promise<{ collection?: string; piece?: string; brief?: string }>;
}) {
  const params = await searchParams;
  // Only accept known slugs from the query string.
  const collection = params.collection ? getCollectionBySlug(params.collection) : undefined;
  const piece = collection?.products.find((product) => product.slug === params.piece);

  return (
    <>
      <PageBand
        breadcrumbs={[{ name: "Request a Quote", href: "/quote" }]}
        eyebrow="Request a quote"
        title="Let's price your piece"
        description="Share a few details and we'll be in touch to discuss your quote. There's no obligation to purchase."
      />
      <div className="bg-sand">
        <div className="mx-auto grid max-w-7xl gap-5 px-5 py-6 sm:px-6 lg:grid-cols-3 lg:gap-10 lg:px-8 lg:py-14">
          <div className="border-t-2 border-gold bg-card p-5 sm:p-8 lg:col-span-2">
            {params.brief === "1" ? (
              <BriefQuoteForm />
            ) : (
              <QuoteForm
                defaultCollection={collection?.slug}
                piece={piece ? { name: piece.name, image: piece.images[0] } : undefined}
              />
            )}
          </div>
          <aside className="tufted self-start border-t-2 border-gold bg-cocoa p-5 text-ivory sm:p-7">
            <h2 className="font-heading text-xl">What helps us quote</h2>
            <ul className="mt-4 space-y-4">
              {helps.map((item) => (
                <li key={item.title} className="flex gap-3">
                  <item.icon className="mt-0.5 size-5 shrink-0 text-gold" strokeWidth={1.75} aria-hidden="true" />
                  <p className="text-sm leading-relaxed text-ivory/85">
                    <strong className="font-medium text-ivory">{item.title}.</strong> {item.text}
                  </p>
                </li>
              ))}
            </ul>
            <Button asChild className="mt-6 h-12 w-full rounded-none bg-gold text-warm-black hover:bg-gold-muted">
              <Link href="/build-your-piece">
                Build your piece step by step
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </Button>
            <Button
              asChild
              variant="outline"
              className="mt-3 h-12 w-full rounded-none border-ivory/50 bg-transparent text-ivory hover:bg-ivory/10 hover:text-ivory"
            >
              <a
                href={whatsappHref(
                  piece
                    ? `Hi Lavish Haus, I'd like a quote for the ${piece.name}. Here are my photos:`
                    : "Hi Lavish Haus, I'd like a quote. Here are my photos:"
                )}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle className="size-4" aria-hidden="true" />
                Send photos on WhatsApp
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </Button>
          </aside>
        </div>
      </div>
      <CtaSection
        title="Not sure what you want yet?"
        description="Look through the rooms first, or come and see the pieces in person."
        image={catalogImage("suite-grey-lacquer-02", "")}
        primaryCta={{ label: "Browse rooms", href: "/collections" }}
        secondaryCta={{ label: "The showroom", href: "/showroom" }}
      />
    </>
  );
}
