import type { ReactNode } from "react";

import { Breadcrumbs, type BreadcrumbItem } from "@/components/shared/breadcrumbs";

/** Dark quilted opening band for pages that don't lead with a photo. */
export function PageBand({
  breadcrumbs,
  eyebrow,
  title,
  description,
  children,
}: {
  breadcrumbs: BreadcrumbItem[];
  eyebrow?: string;
  title: string;
  description?: string;
  children?: ReactNode;
}) {
  return (
    <section className="tufted border-b-2 border-gold/60 bg-cocoa">
      <div className="mx-auto max-w-7xl px-5 pt-6 pb-9 sm:px-6 lg:px-8 lg:pt-10 lg:pb-14">
        <Breadcrumbs items={breadcrumbs} tone="dark" />
        {eyebrow ? (
          <p className="mt-6 text-xs font-medium tracking-[0.2em] text-gold-muted uppercase">{eyebrow}</p>
        ) : null}
        <h1 className="mt-3 max-w-3xl font-heading text-[2.1rem] leading-tight text-ivory sm:text-5xl">
          {title}
        </h1>
        {description ? (
          <p className="mt-3 max-w-2xl leading-relaxed text-ivory/80">{description}</p>
        ) : null}
        {children}
      </div>
    </section>
  );
}
