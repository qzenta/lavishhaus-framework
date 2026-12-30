import type { Metadata } from "next";

import { CtaSection } from "@/components/shared/cta-section";
import { FaqAccordion } from "@/components/shared/faq-accordion";
import { PageBand } from "@/components/shared/page-band";
import { faqs } from "@/content/faqs";
import { catalogImage } from "@/lib/catalog-image";
import { faqJsonLd } from "@/lib/structured-data";

export const metadata: Metadata = {
  title: "FAQs",
  description:
    "Answers to common questions about Lavish Haus furniture, quotes, custom commissions and delivery.",
  alternates: { canonical: "/faqs" },
};

const categoryOrder: (typeof faqs)[number]["category"][] = [
  "General",
  "Quotes & Pricing",
  "Custom Furniture",
  "Delivery & Care",
];

export default function FaqsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd(faqs)) }}
      />
      <PageBand
        breadcrumbs={[{ name: "FAQs", href: "/faqs" }]}
        eyebrow="Support"
        title="Frequently asked questions"
        description="How quotes, custom pieces, delivery and care work."
      />
      <div className="bg-sand">
        <div className="mx-auto grid max-w-7xl gap-8 px-5 py-8 sm:px-6 lg:grid-cols-2 lg:gap-x-10 lg:px-8 lg:py-14">
          {categoryOrder.map((category) => {
            const items = faqs.filter((faq) => faq.category === category);
            if (items.length === 0) return null;
            return (
              <section key={category}>
                <h2 className="font-heading text-xl text-charcoal">{category}</h2>
                <div className="mt-3">
                  <FaqAccordion items={items} />
                </div>
              </section>
            );
          })}
        </div>
      </div>
      <CtaSection
        title="Still wondering?"
        description="Ask us directly, or send the details of your piece for a quote."
        image={catalogImage("bed-honeycomb-timber", "")}
        primaryCta={{ label: "Contact Us", href: "/contact" }}
        secondaryCta={{ label: "Request a Quote", href: "/quote" }}
      />
    </>
  );
}
