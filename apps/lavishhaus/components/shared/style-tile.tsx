import Image from "next/image";
import Link from "next/link";

import { getPiece, pieceHref } from "@/content/collections";
import type { UpholsteryStyle } from "@/content/upholstery";

/** A close-up of one upholstery pattern, linked to the piece it was cut from. */
export function StyleTile({ style }: { style: UpholsteryStyle }) {
  const piece = getPiece(style.collectionSlug, style.productSlug);
  if (!piece) return null;
  return (
    <Link
      href={pieceHref(piece)}
      className="group block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
    >
      <span className="relative block aspect-square overflow-hidden border border-gold/50 bg-walnut">
        <Image
          src={style.image.src}
          alt={style.image.alt}
          fill
          placeholder="blur"
          blurDataURL={style.image.blurDataURL}
          sizes="(min-width: 1024px) 240px, 60vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-110 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
        />
      </span>
      <span className="mt-3 block font-heading text-lg text-ivory group-hover:text-gold-muted">{style.name}</span>
      <span className="mt-0.5 block text-sm leading-relaxed text-ivory/75">{style.note}</span>
    </Link>
  );
}
