import type { ReactNode } from "react";

import { CtaSection } from "@/components/shared/cta-section";
import { PageBand } from "@/components/shared/page-band";

export function LegalPage({
  name,
  href,
  updated,
  children,
}: {
  name: string;
  href: string;
  updated: string;
  children: ReactNode;
}) {
  return (
    <>
      <PageBand breadcrumbs={[{ name, href }]} title={name} description={`Last updated: ${updated}`} />
      <div className="bg-sand">
        <div className="mx-auto max-w-4xl space-y-3 px-5 py-6 leading-relaxed text-charcoal sm:px-6 lg:px-8 lg:py-12">
          {children}
        </div>
      </div>
      <CtaSection
        title="Back to the furniture"
        description="Browse by room, or ask us anything about a piece."
        primaryCta={{ label: "Browse rooms", href: "/collections" }}
        secondaryCta={{ label: "Contact Us", href: "/contact" }}
      />
    </>
  );
}
