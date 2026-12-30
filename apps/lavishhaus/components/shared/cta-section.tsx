import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import type { CatalogImage } from "@/types/catalog";

/** The next step that closes every page. With a photo when one suits. */
export function CtaSection({
  title,
  description,
  primaryCta,
  secondaryCta,
  image,
}: {
  title: string;
  description: string;
  primaryCta: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
  image?: CatalogImage;
}) {
  return (
    <section className="tufted relative overflow-hidden border-t-2 border-gold/60 bg-cocoa">
      {image ? (
        <div className="absolute inset-0">
          <Image
            src={image.src}
            alt=""
            fill
            sizes="100vw"
            style={{ objectPosition: image.position }}
            className="object-cover"
          />
          <div className="absolute inset-0 bg-warm-black/75" />
        </div>
      ) : null}
      <div className="relative mx-auto flex max-w-5xl flex-col items-center gap-4 px-5 py-12 text-center sm:px-6 lg:px-8 lg:py-20">
        <h2 className="font-heading text-3xl text-ivory sm:text-4xl">{title}</h2>
        <p className="max-w-xl text-ivory/85">{description}</p>
        <div className="mt-2 flex w-full flex-col items-stretch justify-center gap-3 sm:w-auto sm:flex-row">
          <Button
            asChild
            className="h-12 rounded-none bg-gold px-7 text-warm-black hover:bg-gold-muted"
          >
            <Link href={primaryCta.href}>
              {primaryCta.label}
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </Button>
          {secondaryCta ? (
            <Button
              asChild
              variant="outline"
              className="h-12 rounded-none border-ivory/50 bg-warm-black/30 px-7 text-ivory hover:bg-ivory/10 hover:text-ivory"
            >
              <Link href={secondaryCta.href}>{secondaryCta.label}</Link>
            </Button>
          ) : null}
        </div>
      </div>
    </section>
  );
}
