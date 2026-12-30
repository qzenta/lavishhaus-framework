"use client";

import Link from "next/link";
import { MessageCircle } from "lucide-react";
import { useEffect, useState } from "react";

import { cn } from "@/lib/utils";

/**
 * Phones only: keeps the quote and WhatsApp buttons for this piece within
 * reach whenever the main ones (the element with `watch` as its id) are off
 * screen. While it shows, it replaces the round WhatsApp button.
 */
export function QuoteBar({
  watch,
  name,
  quoteHref,
  whatsappHref,
}: {
  watch: string;
  name: string;
  quoteHref: string;
  whatsappHref: string;
}) {
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const target = document.getElementById(watch);
    if (!target) return;
    const observer = new IntersectionObserver(([entry]) => setShown(!entry.isIntersecting));
    observer.observe(target);
    return () => observer.disconnect();
  }, [watch]);

  useEffect(() => {
    document.body.toggleAttribute("data-quote-bar", shown);
    return () => document.body.removeAttribute("data-quote-bar");
  }, [shown]);

  return (
    <div
      inert={!shown}
      className={cn(
        "fixed inset-x-0 bottom-0 z-40 border-t-2 border-gold bg-warm-black px-4 pt-2 pb-[max(0.6rem,env(safe-area-inset-bottom))] transition-transform duration-300 lg:hidden",
        shown ? "translate-y-0" : "translate-y-full"
      )}
    >
      <p className="truncate text-xs text-ivory/80">{name}</p>
      <div className="mt-1.5 grid grid-cols-[1fr_auto] gap-2">
        <Link
          href={quoteHref}
          className="flex h-12 items-center justify-center bg-gold text-sm font-medium text-warm-black focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ivory"
        >
          Get a quote
        </Link>
        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="flex h-12 items-center justify-center gap-2 bg-[#25D366] px-4 text-sm font-medium text-warm-black focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ivory"
        >
          <MessageCircle className="size-5" aria-hidden="true" />
          WhatsApp
          <span className="sr-only"> about the {name} (opens in a new tab)</span>
        </a>
      </div>
    </div>
  );
}
