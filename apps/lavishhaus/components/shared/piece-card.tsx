import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Images } from "lucide-react";

import { pieceHref, type PieceRef } from "@/content/collections";
import { cn } from "@/lib/utils";

/** One photographed piece: photo, name and a line on what it is. */
export function PieceCard({
  piece,
  sizes = "(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 50vw",
  compact = false,
  className,
}: {
  piece: PieceRef;
  sizes?: string;
  /** Two-up on a phone: name only. */
  compact?: boolean;
  className?: string;
}) {
  const { product } = piece;
  const image = product.images[0];
  return (
    <Link
      href={pieceHref(piece)}
      className={cn(
        "group flex h-full flex-col bg-card text-charcoal shadow-[0_1px_0_rgba(42,39,36,0.12)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold",
        className
      )}
    >
      <div className="relative aspect-4/5 overflow-hidden bg-clay">
        <Image
          src={image.src}
          alt={image.alt}
          fill
          placeholder={image.blurDataURL ? "blur" : "empty"}
          blurDataURL={image.blurDataURL}
          sizes={sizes}
          style={{ objectPosition: image.position }}
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
        />
        {product.images.length > 1 ? (
          <span className="absolute right-2 bottom-2 flex items-center gap-1 bg-warm-black/75 px-2 py-1 text-xs text-ivory">
            <Images className="size-3.5" aria-hidden="true" />
            {product.images.length}
            <span className="sr-only"> photos</span>
          </span>
        ) : null}
      </div>
      <div className={cn("flex flex-1 flex-col border-t-2 border-gold", compact ? "p-3 sm:p-5" : "p-4 sm:p-5")}>
        <h3 className={cn("font-heading leading-snug group-hover:text-walnut", compact ? "text-base sm:text-xl" : "text-xl")}>
          {product.name}
        </h3>
        <p className={cn("mt-1.5 text-sm leading-relaxed text-muted-foreground", compact && "hidden sm:block")}>
          {product.shortDescription}
        </p>
        <span className="mt-auto flex items-center gap-1.5 pt-3 text-sm font-medium text-walnut">
          View piece
          <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
        </span>
      </div>
    </Link>
  );
}
