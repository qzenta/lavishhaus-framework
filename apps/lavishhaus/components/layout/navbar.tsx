"use client";

import Image from "next/image";
import Link from "next/link";
import dynamic from "next/dynamic";
import { useRef, useState } from "react";
import { Menu, MessageCircle } from "lucide-react";

import { COLLECTIONS_HREF, collectionCategories, primaryNav } from "@/config/nav";
import { siteConfig } from "@/config/site";
import { Button } from "@/components/ui/button";
import { CollectionsMenu } from "@/components/layout/collections-menu";

// The mobile menu (Radix Dialog) is only downloaded when it's first opened.
const MobileMenu = dynamic(() => import("./mobile-menu").then((m) => m.MobileMenu), {
  ssr: false,
});

const navItem =
  "flex min-h-10 items-center px-2.5 text-sm font-medium text-charcoal hover:bg-sand focus-visible:outline-2 focus-visible:outline-gold";

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [menuRequested, setMenuRequested] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  const collectionsIndex = primaryNav.findIndex((link) => link.href === COLLECTIONS_HREF);
  const collectionsLabel = primaryNav[collectionsIndex].label;
  // The logo is the way home here; the phone menu lists Home as well.
  const afterCollections = primaryNav.slice(collectionsIndex + 1);

  return (
    <header className="sticky top-0 z-50 border-b border-gold/50 bg-card">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-2.5 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="flex items-center"
          aria-label={`${siteConfig.name} home`}
        >
          <Image
            src="/images/logo-dark.png"
            alt={siteConfig.name}
            width={139}
            height={56}
            className="h-14 w-auto"
          />
        </Link>

        <nav aria-label="Main" className="hidden xl:block">
          <ul className="flex items-center gap-1">
            <li className="relative">
              <CollectionsMenu label={collectionsLabel} categories={collectionCategories} />
            </li>
            {afterCollections.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className={navItem}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="hidden items-center gap-3 xl:flex">
          <Button asChild variant="ghost" size="sm">
            <a
              href={`https://wa.me/${siteConfig.contact.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat with Lavish Haus on WhatsApp"
            >
              <MessageCircle className="size-4" aria-hidden="true" />
              WhatsApp
            </a>
          </Button>
          <Button
            asChild
            className="bg-charcoal text-ivory hover:bg-warm-black rounded-none px-5"
          >
            <Link href="/quote">Request a Quote</Link>
          </Button>
        </div>

        <Button
          ref={menuButtonRef}
          variant="ghost"
          size="icon"
          aria-label="Open menu"
          aria-haspopup="dialog"
          aria-expanded={mobileOpen}
          className="-mr-2 size-11 rounded-none xl:hidden"
          onClick={() => {
            setMenuRequested(true);
            setMobileOpen(true);
          }}
        >
          <Menu className="size-6" aria-hidden="true" />
        </Button>
        {menuRequested ? (
          <MobileMenu
            open={mobileOpen}
            onOpenChange={setMobileOpen}
            returnFocusTo={menuButtonRef}
          />
        ) : null}
      </div>
    </header>
  );
}
