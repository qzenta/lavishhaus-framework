import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Hero } from "@/components/shared/hero";
import { ContactTiles } from "@/components/shared/contact-tiles";
import { CtaSection } from "@/components/shared/cta-section";
import { ContactForm } from "@/components/shared/contact-form";
import { catalogImage } from "@/lib/catalog-image";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact Lavish Haus by phone, email or WhatsApp, or arrange a visit to the showroom on Ontdekkers Road, Randburg.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  const { showroom } = siteConfig;

  return (
    <div>
      <Hero
        eyebrow="Get in touch"
        title="Contact Lavish Haus"
        description="Questions about a piece, a custom commission or a showroom visit: we'd love to hear from you."
        image={catalogImage("console-brass-drawers", "White two-drawer console on a brass-tone frame beneath a round mirror")}
        breadcrumbs={[{ name: "Contact", href: "/contact" }]}
      />

      <section className="tufted bg-cocoa">
        <div className="mx-auto max-w-7xl px-5 py-7 sm:px-6 lg:px-8 lg:py-10">
          <h2 className="sr-only">Talk to us directly</h2>
          <ContactTiles />
        </div>
      </section>

      <section className="border-t-2 border-gold/60 bg-sand">
        <div className="mx-auto grid max-w-7xl gap-5 px-5 py-8 sm:px-6 lg:grid-cols-3 lg:gap-10 lg:px-8 lg:py-14">
          <div className="border-t-2 border-gold bg-card p-5 sm:p-8 lg:col-span-2">
            <h2 className="font-heading text-2xl text-charcoal">Send a message</h2>
            <div className="mt-5">
              <ContactForm />
            </div>
          </div>
          <aside className="self-start border-l-2 border-gold bg-clay p-5 sm:p-7">
            <h2 className="font-heading text-xl text-charcoal">{showroom.name}</h2>
            <address className="mt-3 leading-relaxed text-charcoal not-italic">
              {showroom.streetAddress}, {showroom.addressLocality}, {showroom.addressRegion}{" "}
              {showroom.postalCode}
            </address>
            <p className="mt-2 leading-relaxed text-charcoal">{showroom.visitNote}</p>
            <Link
              href="/showroom"
              className="mt-4 inline-flex min-h-11 items-center gap-2 font-medium text-walnut underline-offset-4 hover:underline"
            >
              About the showroom
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </aside>
        </div>
      </section>

      <CtaSection
        title="Know which piece you want?"
        description="Go straight to a quote request, with no obligation."
        image={catalogImage("bed-navy-channel-wall", "")}
        primaryCta={{ label: "Request a Quote", href: "/quote" }}
        secondaryCta={{ label: "Browse rooms", href: "/collections" }}
      />
    </div>
  );
}
