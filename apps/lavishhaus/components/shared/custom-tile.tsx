import Image from "next/image";
import Link from "next/link";
import { ArrowRight, PenTool } from "lucide-react";

import { catalogImage } from "@/lib/catalog-image";
import { cn } from "@/lib/utils";

const background = catalogImage("tv-led-01", "");

/** Fills the last place in an uneven grid with the custom route instead of a gap. */
export function CustomTile({ className }: { className?: string }) {
  return (
    <Link
      href="/quote?collection=bespoke-commissions"
      className={cn(
        "group relative flex h-full flex-col justify-end overflow-hidden border-b-2 border-gold bg-cocoa p-4 text-ivory focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold sm:p-6",
        className
      )}
    >
      <Image
        src={background.src}
        alt=""
        fill
        sizes="(min-width: 1024px) 60vw, 50vw"
        style={{ objectPosition: background.position }}
        className="object-cover opacity-70"
      />
      <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-warm-black via-warm-black/60 to-warm-black/20" />
      <PenTool className="relative mb-auto size-7 text-gold" strokeWidth={1.5} aria-hidden="true" />
      <span className="relative font-heading text-lg leading-snug sm:text-2xl">Something made for your space</span>
      <span className="relative mt-1.5 text-sm leading-relaxed text-ivory/80">Send a photo, a sketch or your measurements.</span>
      <span className="relative mt-3 flex items-center gap-1.5 text-sm font-medium text-gold-muted">
        Custom enquiry
        <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
      </span>
    </Link>
  );
}

/**
 * Rounds a grid of pieces (two to a row on phones, three from lg up) off with
 * the custom route, so no row ends in a hole.
 */
export function GridFillers({ count }: { count: number }) {
  return (
    <>
      {count % 2 === 1 ? <CustomTile className="lg:hidden" /> : null}
      {count % 3 !== 0 ? (
        <CustomTile className={count % 3 === 1 ? "hidden lg:col-span-2 lg:flex" : "hidden lg:flex"} />
      ) : null}
    </>
  );
}
