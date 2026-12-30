"use client";

import Image from "next/image";
import dynamic from "next/dynamic";
import { Expand } from "lucide-react";
import { useRef, useState } from "react";

import { cn } from "@/lib/utils";
import type { CatalogImage } from "@/types/catalog";

// Only downloaded when a photo is opened.
const PhotoViewer = dynamic(() => import("./photo-viewer").then((m) => m.PhotoViewer), { ssr: false });

/** One piece, every angle: swipe on a phone, thumbnails to jump, tap to look closer. */
export function PieceGallery({ images, name }: { images: CatalogImage[]; name: string }) {
  const stripRef = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState(false);

  const show = (index: number) => {
    const strip = stripRef.current;
    if (strip) strip.scrollTo({ left: index * strip.clientWidth, behavior: "smooth" });
  };

  return (
    <div>
      <div className="relative">
        <ul
          ref={stripRef}
          aria-label={`Photos of the ${name}`}
          onScroll={(event) => {
            const el = event.currentTarget;
            setActive(Math.round(el.scrollLeft / el.clientWidth));
          }}
          className="no-scrollbar flex snap-x snap-mandatory overflow-x-auto bg-warm-black"
        >
          {images.map((image, index) => (
            <li key={image.src} className="w-full shrink-0 snap-center">
              <button
                type="button"
                onClick={() => {
                  setActive(index);
                  setOpen(true);
                }}
                aria-label={`Look closer: ${image.alt}`}
                className="relative block aspect-square w-full cursor-zoom-in focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-gold"
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  loading={index === 0 ? "eager" : "lazy"}
                  fetchPriority={index === 0 ? "high" : "auto"}
                  placeholder={image.blurDataURL ? "blur" : "empty"}
                  blurDataURL={image.blurDataURL}
                  sizes="(min-width: 1024px) 55vw, 100vw"
                  style={{ objectPosition: image.position }}
                  className="object-cover"
                />
              </button>
            </li>
          ))}
        </ul>
        <span className="pointer-events-none absolute right-3 bottom-3 flex items-center gap-1.5 bg-warm-black/80 px-3 py-2 text-xs text-ivory">
          <Expand className="size-3.5" aria-hidden="true" />
          {images.length > 1 ? `${active + 1} of ${images.length}, tap to zoom` : "Tap to zoom"}
        </span>
      </div>

      {images.length > 1 ? (
        <ul className="mt-2 grid grid-cols-5 gap-2 px-5 sm:px-0">
          {images.map((image, index) => (
            <li key={image.src}>
              <button
                type="button"
                onClick={() => show(index)}
                aria-label={`Show photo ${index + 1}`}
                aria-current={index === active}
                className={cn(
                  "relative block aspect-square w-full border-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-charcoal",
                  index === active ? "border-walnut" : "border-transparent opacity-75 hover:opacity-100"
                )}
              >
                <Image
                  src={image.src}
                  alt=""
                  fill
                  sizes="120px"
                  style={{ objectPosition: image.position }}
                  className="object-cover"
                />
              </button>
            </li>
          ))}
        </ul>
      ) : null}

      {open ? <PhotoViewer images={images} startIndex={active} onClose={() => setOpen(false)} /> : null}
    </div>
  );
}
