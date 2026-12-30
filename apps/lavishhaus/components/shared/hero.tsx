import Image from "next/image";

import { Breadcrumbs, type BreadcrumbItem } from "@/components/shared/breadcrumbs";
import { cn } from "@/lib/utils";
import type { CatalogImage } from "@/types/catalog";

/** Photo banner that opens a page. Renders as a quilted dark band when no photo exists. */
export function Hero({
  eyebrow,
  title,
  description,
  image,
  imagePosition,
  breadcrumbs,
}: {
  eyebrow?: string;
  title: string;
  description: string;
  image?: CatalogImage;
  imagePosition?: string;
  breadcrumbs?: BreadcrumbItem[];
}) {
  return (
    <section
      className={
        image
          ? "relative flex h-[46svh] max-h-[480px] min-h-[340px] items-end overflow-hidden bg-warm-black lg:grid lg:h-auto lg:max-h-none lg:min-h-[430px] lg:grid-cols-12 lg:items-stretch lg:border-b-2 lg:border-gold/60 lg:bg-cocoa"
          : "tufted relative flex min-h-[260px] items-end border-b-2 border-gold/60 bg-cocoa"
      }
    >
      {image ? (
        // Most photos are portrait, so wide screens get them beside the text, not stretched behind it.
        <div className="absolute inset-0 lg:relative lg:col-span-6 lg:col-start-7 lg:row-start-1">
          <Image
            src={image.src}
            alt={image.alt}
            fill
            loading="eager"
            fetchPriority="high"
            placeholder={image.blurDataURL ? "blur" : "empty"}
            blurDataURL={image.blurDataURL}
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
            style={{ objectPosition: imagePosition ?? image.position }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-warm-black via-warm-black/70 via-40% to-warm-black/10 lg:hidden" />
        </div>
      ) : null}

      <div
        className={cn(
          "relative z-10 mx-auto w-full max-w-7xl px-5 pt-16 pb-7 sm:px-6 lg:px-8 lg:pb-12",
          image &&
            "lg:tufted lg:col-span-6 lg:col-start-1 lg:row-start-1 lg:mx-0 lg:flex lg:max-w-none lg:flex-col lg:justify-center lg:py-12 lg:pr-12 lg:pl-[max(2rem,calc((100vw-80rem)/2+2rem))]"
        )}
      >
        {breadcrumbs ? <Breadcrumbs items={breadcrumbs} tone="dark" /> : null}
        {eyebrow ? (
          <p className="mt-4 text-xs font-medium tracking-[0.2em] text-gold-muted uppercase lg:mt-7">{eyebrow}</p>
        ) : null}
        <h1 className="mt-2 max-w-3xl font-heading text-[2.1rem] leading-tight text-ivory sm:text-5xl">
          {title}
        </h1>
        <p className="mt-2 max-w-xl leading-relaxed text-ivory/85 sm:text-lg lg:mt-4">{description}</p>
      </div>
    </section>
  );
}
