"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Pause, Play } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { CatalogImage } from "@/types/catalog";

export interface HeroSlide {
  image: CatalogImage;
  /** Names the photographed piece. */
  label: string;
  href: string;
}

const INTERVAL_MS = 6000;

/**
 * Homepage first screen. The headline and buttons stay put while photos of
 * real pieces change behind them (beside them from lg up). The first photo is
 * in the HTML; the others are only requested once the page has loaded.
 */
export function HeroSlider({
  eyebrow,
  title,
  description,
  slides,
  primaryCta,
  secondaryCta,
}: {
  eyebrow: string;
  title: string;
  description: string;
  slides: HeroSlide[];
  primaryCta: { label: string; href: string };
  secondaryCta: { label: string; href: string };
}) {
  const [active, setActive] = useState(0);
  const [loaded, setLoaded] = useState(false);
  // "auto" until the visitor takes over with a dot, a swipe or the pause button.
  const [playing, setPlaying] = useState(true);
  const [held, setHeld] = useState(false);
  const touchX = useRef<number | null>(null);

  const go = useCallback(
    (index: number) => setActive((index + slides.length) % slides.length),
    [slides.length]
  );

  useEffect(() => {
    const ready = () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setPlaying(false);
      setLoaded(true);
    };
    const start = () => window.setTimeout(ready, 1200);
    if (document.readyState === "complete") {
      const t = start();
      return () => window.clearTimeout(t);
    }
    window.addEventListener("load", start, { once: true });
    return () => window.removeEventListener("load", start);
  }, []);

  useEffect(() => {
    if (!loaded || !playing || held) return;
    const timer = window.setInterval(() => {
      if (!document.hidden) setActive((i) => (i + 1) % slides.length);
    }, INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [loaded, playing, held, slides.length]);

  const current = slides[active];

  return (
    <section
      aria-label="Featured pieces"
      className="relative flex min-h-[calc(100svh-4.75rem)] items-end overflow-hidden bg-warm-black lg:grid lg:min-h-[min(82vh,740px)] lg:grid-cols-12 lg:items-stretch"
      onMouseEnter={() => setHeld(true)}
      onMouseLeave={() => setHeld(false)}
      onFocusCapture={() => setHeld(true)}
      onBlurCapture={() => setHeld(false)}
      onTouchStart={(e) => {
        touchX.current = e.touches[0].clientX;
      }}
      onTouchEnd={(e) => {
        if (touchX.current === null) return;
        const moved = e.changedTouches[0].clientX - touchX.current;
        touchX.current = null;
        if (Math.abs(moved) < 48) return;
        setPlaying(false);
        go(active + (moved < 0 ? 1 : -1));
      }}
    >
      <div className="absolute inset-x-0 top-0 h-[66%] lg:relative lg:h-auto lg:col-span-7 lg:col-start-6 lg:row-start-1">
        {slides.map((slide, index) =>
          index === 0 || loaded ? (
            <Image
              key={slide.image.src}
              src={slide.image.src}
              alt={index === active ? slide.image.alt : ""}
              aria-hidden={index !== active}
              fill
              loading={index === 0 ? "eager" : "lazy"}
              fetchPriority={index === 0 ? "high" : "low"}
              placeholder={index === 0 && slide.image.blurDataURL ? "blur" : "empty"}
              blurDataURL={index === 0 ? slide.image.blurDataURL : undefined}
              sizes="(min-width: 1024px) 60vw, 100vw"
              className={cn(
                "object-cover transition-opacity duration-1000",
                index === active ? "opacity-100" : "opacity-0"
              )}
              style={{ objectPosition: slide.image.position }}
            />
          ) : null
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-warm-black from-2% via-warm-black/60 via-22% to-transparent to-50% lg:hidden" />
      </div>

      <div className="relative z-10 w-full px-5 pt-48 pb-4 sm:px-6 lg:col-span-5 lg:col-start-1 lg:row-start-1 lg:flex lg:flex-col lg:justify-center lg:py-16 lg:pr-12 lg:pl-[max(2rem,calc((100vw-80rem)/2+2rem))]">
        <p className="text-xs font-medium tracking-[0.2em] text-gold-muted uppercase">{eyebrow}</p>
        <h1 className="mt-3 max-w-xl font-heading text-[2.35rem] leading-[1.08] text-ivory sm:text-6xl lg:text-[3.4rem] xl:text-6xl">
          {title}
        </h1>
        <p className="mt-3 max-w-lg leading-relaxed text-ivory/85 sm:text-lg">{description}</p>
        <div className="mt-5 grid grid-cols-2 gap-3 sm:flex">
          <Button
            asChild
            className="h-12 rounded-none bg-gold px-4 text-warm-black hover:bg-gold-muted sm:px-7"
          >
            <Link href={primaryCta.href}>
              {primaryCta.label}
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </Button>
          <Button
            asChild
            variant="outline"
            className="h-12 rounded-none border-ivory/60 bg-warm-black/40 px-4 text-ivory hover:bg-ivory/10 hover:text-ivory sm:px-7"
          >
            <Link href={secondaryCta.href}>{secondaryCta.label}</Link>
          </Button>
        </div>

        <div className="mt-5 flex items-center justify-between gap-3 border-t border-ivory/20 pt-2 lg:mt-10">
          <Link
            href={current.href}
            className="flex min-h-11 min-w-0 items-center gap-2 text-sm text-ivory/90 underline-offset-4 hover:underline"
          >
            <span className="truncate">{current.label}</span>
            <ArrowRight className="size-4 shrink-0 text-gold" aria-hidden="true" />
          </Link>
          <div className="flex shrink-0 items-center">
            {slides.map((slide, index) => (
              <button
                key={slide.label}
                type="button"
                aria-label={`Show ${slide.label}`}
                aria-current={index === active}
                onClick={() => {
                  setPlaying(false);
                  go(index);
                }}
                className="flex h-11 w-7 items-center justify-center focus-visible:outline-2 focus-visible:outline-gold-muted"
              >
                <span
                  className={cn(
                    "h-1 w-5 transition-colors",
                    index === active ? "bg-gold" : "bg-ivory/35"
                  )}
                />
              </button>
            ))}
            <button
              type="button"
              aria-label={playing ? "Pause the photos" : "Play the photos"}
              onClick={() => setPlaying((p) => !p)}
              className="flex size-11 items-center justify-center text-ivory/80 hover:text-ivory focus-visible:outline-2 focus-visible:outline-gold-muted"
            >
              {playing ? (
                <Pause className="size-4" aria-hidden="true" />
              ) : (
                <Play className="size-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
