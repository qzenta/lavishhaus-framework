"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useRef, type ReactNode } from "react";

import { cn } from "@/lib/utils";

/**
 * A row that swipes sideways on a phone, with arrow buttons on wider screens.
 * Plain scrolling with snap points: it works without JavaScript.
 */
export function Rail({
  label,
  tone = "light",
  children,
  className,
}: {
  label: string;
  tone?: "light" | "dark";
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLUListElement>(null);
  const move = (direction: 1 | -1) => {
    const el = ref.current;
    if (el) el.scrollBy({ left: direction * el.clientWidth * 0.8, behavior: "smooth" });
  };
  const arrow = cn(
    "hidden size-11 items-center justify-center border transition-colors sm:flex",
    tone === "dark"
      ? "border-ivory/30 text-ivory hover:bg-ivory/10"
      : "border-charcoal/30 text-charcoal hover:bg-charcoal hover:text-ivory"
  );

  return (
    <div className={className}>
      <ul
        ref={ref}
        tabIndex={0}
        aria-label={label}
        className="no-scrollbar -mx-5 flex snap-x snap-mandatory scroll-px-5 gap-4 overflow-x-auto px-5 pb-1 focus-visible:outline-2 focus-visible:outline-gold sm:-mx-6 sm:scroll-px-6 sm:px-6 lg:mx-0 lg:scroll-px-0 lg:px-0"
      >
        {children}
      </ul>
      <div className="mt-5 hidden justify-end gap-2 sm:flex">
        <button type="button" onClick={() => move(-1)} aria-label={`${label}: back`} className={arrow}>
          <ChevronLeft className="size-5" aria-hidden="true" />
        </button>
        <button type="button" onClick={() => move(1)} aria-label={`${label}: forward`} className={arrow}>
          <ChevronRight className="size-5" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
