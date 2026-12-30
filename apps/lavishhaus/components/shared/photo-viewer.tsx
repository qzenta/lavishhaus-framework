"use client";

import Image from "next/image";
import { ChevronLeft, ChevronRight, X, ZoomIn, ZoomOut } from "lucide-react";
import { useCallback, useEffect, useRef, useState, type MouseEvent } from "react";

import { cn } from "@/lib/utils";
import type { CatalogImage } from "@/types/catalog";

const ZOOM = 2.4;

/**
 * Full-screen photos on the browser's own <dialog>, which handles focus, Esc
 * and the page behind. Swipe or use the arrows to move; tap a photo to look
 * closer, then drag to look around.
 */
export function PhotoViewer({
  images,
  startIndex,
  onClose,
}: {
  images: CatalogImage[];
  startIndex: number;
  onClose: () => void;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const paneRef = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(startIndex);
  const [zoomed, setZoomed] = useState(false);
  const touchX = useRef<number | null>(null);
  const focus = useRef({ x: 0.5, y: 0.5 });

  useEffect(() => {
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) dialog.showModal();
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, []);

  // Bring the spot that was tapped to the middle.
  useEffect(() => {
    const pane = paneRef.current;
    if (!pane || !zoomed) return;
    pane.scrollLeft = focus.current.x * pane.scrollWidth - pane.clientWidth / 2;
    pane.scrollTop = focus.current.y * pane.scrollHeight - pane.clientHeight / 2;
  }, [zoomed]);

  const go = useCallback(
    (step: number) => {
      setZoomed(false);
      setIndex((i) => (i + step + images.length) % images.length);
    },
    [images.length]
  );

  const toggleZoom = (event?: MouseEvent<HTMLElement>) => {
    if (event) {
      const box = event.currentTarget.getBoundingClientRect();
      focus.current = {
        x: (event.clientX - box.left) / box.width,
        y: (event.clientY - box.top) / box.height,
      };
    } else {
      focus.current = { x: 0.5, y: 0.5 };
    }
    setZoomed((z) => !z);
  };

  const image = images[index];
  const control =
    "flex size-12 items-center justify-center bg-warm-black/80 text-ivory hover:bg-charcoal focus-visible:outline-2 focus-visible:outline-gold";

  return (
    <dialog
      ref={dialogRef}
      aria-label="Photos"
      onClose={onClose}
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft") go(-1);
        if (event.key === "ArrowRight") go(1);
      }}
      className="m-0 h-dvh max-h-none w-screen max-w-none bg-warm-black p-0 text-ivory backdrop:bg-warm-black"
    >
      <div className="flex h-full flex-col">
        <div className="flex items-center justify-between gap-3 border-b border-gold/40 pl-4">
          <p className="text-sm text-ivory/85" aria-live="polite">
            {index + 1} of {images.length}
          </p>
          <div className="flex">
            <button
              type="button"
              onClick={() => toggleZoom()}
              aria-label={zoomed ? "Zoom out" : "Zoom in"}
              className={control}
            >
              {zoomed ? <ZoomOut className="size-5" aria-hidden="true" /> : <ZoomIn className="size-5" aria-hidden="true" />}
            </button>
            <button type="button" onClick={() => dialogRef.current?.close()} aria-label="Close photos" className={control}>
              <X className="size-6" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="relative min-h-0 flex-1">
          <div
            ref={paneRef}
            tabIndex={zoomed ? 0 : -1}
            className={cn("absolute inset-0", zoomed ? "overflow-auto" : "overflow-hidden")}
            onTouchStart={(e) => {
              touchX.current = !zoomed && e.touches.length === 1 ? e.touches[0].clientX : null;
            }}
            onTouchEnd={(e) => {
              if (touchX.current === null) return;
              const moved = e.changedTouches[0].clientX - touchX.current;
              touchX.current = null;
              if (images.length > 1 && Math.abs(moved) > 48) go(moved < 0 ? 1 : -1);
            }}
          >
            <div
              className={cn("relative", zoomed ? "cursor-zoom-out" : "cursor-zoom-in")}
              style={{ width: zoomed ? `${ZOOM * 100}%` : "100%", height: zoomed ? `${ZOOM * 100}%` : "100%" }}
              onClick={toggleZoom}
            >
              <Image
                key={image.src}
                src={image.src}
                alt={image.alt}
                fill
                sizes={zoomed ? "200vw" : "100vw"}
                placeholder={image.blurDataURL ? "blur" : "empty"}
                blurDataURL={image.blurDataURL}
                className="object-contain"
              />
            </div>
          </div>
          {images.length > 1 && !zoomed ? (
            <>
              <button type="button" onClick={() => go(-1)} aria-label="Previous photo" className={cn(control, "absolute top-1/2 left-0 -translate-y-1/2")}>
                <ChevronLeft className="size-6" aria-hidden="true" />
              </button>
              <button type="button" onClick={() => go(1)} aria-label="Next photo" className={cn(control, "absolute top-1/2 right-0 -translate-y-1/2")}>
                <ChevronRight className="size-6" aria-hidden="true" />
              </button>
            </>
          ) : null}
        </div>

        <p className="border-t border-gold/40 px-4 py-3 text-sm leading-relaxed text-ivory/85">{image.alt}</p>
      </div>
    </dialog>
  );
}
