"use client";

import Image from "next/image";
import dynamic from "next/dynamic";
import { useState } from "react";

import { cn } from "@/lib/utils";
import type { CatalogImage } from "@/types/catalog";

// Only downloaded when a photo is opened.
const PhotoViewer = dynamic(() => import("./photo-viewer").then((m) => m.PhotoViewer), { ssr: false });

/** A grid of photos that open full screen. */
export function GalleryLightbox({ images }: { images: CatalogImage[] }) {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4">
        {images.map((image, index) => (
          <button
            key={image.src}
            type="button"
            onClick={() => setOpen(index)}
            aria-label={`Look closer: ${image.alt}`}
            className={cn(
              "group relative cursor-zoom-in overflow-hidden bg-clay focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold",
              // An odd number of photos leaves no hole at the end of the last row.
              index === 0 && images.length % 2 === 1 ? "col-span-2 aspect-4/3 sm:aspect-auto" : "aspect-square"
            )}
          >
            <Image
              src={image.src}
              alt={image.alt}
              fill
              placeholder={image.blurDataURL ? "blur" : "empty"}
              blurDataURL={image.blurDataURL}
              sizes="(min-width: 640px) 50vw, 100vw"
              style={{ objectPosition: image.position }}
              className="object-cover transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
            />
          </button>
        ))}
      </div>
      {open !== null ? <PhotoViewer images={images} startIndex={open} onClose={() => setOpen(null)} /> : null}
    </>
  );
}
