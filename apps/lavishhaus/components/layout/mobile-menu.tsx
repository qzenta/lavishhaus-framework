"use client";

import Image from "next/image";
import Link from "next/link";
import type { RefObject } from "react";

import { COLLECTIONS_HREF, collectionCategories, primaryNav } from "@/config/nav";
import { siteConfig } from "@/config/site";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetClose,
} from "@/components/ui/sheet";

export function MobileMenu({
  open,
  onOpenChange,
  returnFocusTo,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  returnFocusTo: RefObject<HTMLButtonElement | null>;
}) {
  const collectionsIndex = primaryNav.findIndex((link) => link.href === COLLECTIONS_HREF);
  const collectionsLabel = primaryNav[collectionsIndex].label;
  const beforeCollections = primaryNav.slice(0, collectionsIndex);
  const afterCollections = primaryNav.slice(collectionsIndex + 1);

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        side="right"
        className="w-full max-w-sm overflow-y-auto bg-linen"
        onCloseAutoFocus={(event) => {
          event.preventDefault();
          returnFocusTo.current?.focus();
        }}
      >
        <SheetHeader>
          <SheetTitle>
            <Image
              src="/images/logo-dark.png"
              alt={siteConfig.name}
              width={139}
              height={56}
              className="h-14 w-auto"
            />
          </SheetTitle>
        </SheetHeader>
        <nav className="flex flex-col gap-0.5 px-4 pb-8">
          {beforeCollections.map((link) => (
            <SheetClose asChild key={link.href}>
              <Link
                href={link.href}
                className="px-2 py-2.5 font-medium text-charcoal hover:bg-sand"
              >
                {link.label}
              </Link>
            </SheetClose>
          ))}
          <p className="mt-2 mb-1 text-xs tracking-wide text-muted-foreground uppercase">
            {collectionsLabel}
          </p>
          <div className="grid grid-cols-2 gap-2">
            {collectionCategories.map((category) => (
              <SheetClose asChild key={category.slug}>
                <Link
                  href={`/collections/${category.slug}`}
                  className="border-l-2 border-gold bg-card px-3 py-3 text-sm text-charcoal hover:bg-sand"
                >
                  {category.label}
                </Link>
              </SheetClose>
            ))}
          </div>
          <div className="my-3 h-px bg-border" />
          {afterCollections.map((link) => (
            <SheetClose asChild key={link.href}>
              <Link
                href={link.href}
                className="px-2 py-2.5 font-medium text-charcoal hover:bg-sand"
              >
                {link.label}
              </Link>
            </SheetClose>
          ))}
          <div className="my-3 h-px bg-border" />
          <SheetClose asChild>
            <Button
              asChild
              className="h-12 rounded-none bg-charcoal text-ivory hover:bg-warm-black"
            >
              <Link href="/quote">Request a Quote</Link>
            </Button>
          </SheetClose>
        </nav>
      </SheetContent>
    </Sheet>
  );
}
