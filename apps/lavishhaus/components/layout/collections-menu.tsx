"use client";

import { ChevronDown } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

import { COLLECTIONS_HREF, type NavCategory } from "@/config/nav";
import { cn } from "@/lib/utils";

/** The rooms dropdown on wide screens: opens on hover, click or keyboard; Esc closes it. */
export function CollectionsMenu({ label, categories }: { label: string; categories: NavCategory[] }) {
  const pathname = usePathname();
  // Remembering where it was opened closes it again after a link is followed.
  const [openedOn, setOpenedOn] = useState<string | null>(null);
  const open = openedOn === pathname;
  const root = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const setOpen = (next: boolean) => setOpenedOn(next ? pathname : null);

  useEffect(() => {
    if (!open) return;
    const outside = (event: PointerEvent) => {
      if (!root.current?.contains(event.target as Node)) setOpenedOn(null);
    };
    const escape = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpenedOn(null);
      if (root.current?.contains(document.activeElement)) button.current?.focus();
    };
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("keydown", escape);
    };
  }, [open]);

  return (
    <div
      ref={root}
      onPointerEnter={(event) => event.pointerType === "mouse" && setOpen(true)}
      onPointerLeave={(event) => event.pointerType === "mouse" && setOpen(false)}
      onBlur={(event) => {
        if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
    >
      <button
        ref={button}
        type="button"
        aria-expanded={open}
        aria-controls="collections-menu"
        // A mouse has already opened it by hovering, so only keyboard and touch toggle.
        onClick={(event) => setOpen((event.nativeEvent as PointerEvent).pointerType === "mouse" ? true : !open)}
        className="flex min-h-10 items-center gap-1.5 px-2.5 text-sm font-medium text-charcoal hover:bg-sand focus-visible:outline-2 focus-visible:outline-gold"
      >
        {label}
        <ChevronDown className={cn("size-3.5 transition-transform", open && "rotate-180")} aria-hidden="true" />
      </button>
      <div id="collections-menu" hidden={!open} className="absolute top-full left-0 z-50 w-[35rem] pt-2">
        <div className="border border-gold/50 border-t-2 border-t-gold bg-card p-2 shadow-xl">
          <ul className="grid grid-cols-2 gap-1">
            {categories.map((category) => (
              <li key={category.slug}>
                <Link
                  href={`/collections/${category.slug}`}
                  className="block h-full p-3 hover:bg-sand focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-gold"
                >
                  <span className="block font-heading text-base text-charcoal">{category.label}</span>
                  <span className="mt-0.5 block text-xs text-muted-foreground">{category.description}</span>
                </Link>
              </li>
            ))}
          </ul>
          <Link
            href={COLLECTIONS_HREF}
            className="mt-1 flex min-h-11 items-center justify-center bg-cocoa text-sm font-medium text-ivory hover:bg-warm-black focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-gold"
          >
            See every piece
          </Link>
        </div>
      </div>
    </div>
  );
}
