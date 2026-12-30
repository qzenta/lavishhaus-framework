"use client";

import { MessageCircle } from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

import { whatsappHref } from "@/lib/contact-links";
import { cn } from "@/lib/utils";

/** Pages with their own WhatsApp button beside a form, where this one would cover the controls. */
const OWN_BUTTON = ["/quote", "/build-your-piece", "/room-planner"];

/** On phones it waits until the first screen has scrolled away, so it never sits on the opening buttons. */
export function WhatsappFab() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 280);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (OWN_BUTTON.includes(pathname)) return null;

  return (
    <a
      href={whatsappHref()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Lavish Haus on WhatsApp (opens in a new tab)"
      className={cn(
        "whatsapp-fab fixed right-4 bottom-4 z-40 flex size-12 items-center justify-center rounded-full bg-[#25D366] text-warm-black shadow-lg transition hover:scale-105 focus-visible:ring-2 focus-visible:ring-gold focus-visible:outline-none sm:right-5 sm:bottom-5 sm:size-14",
        !scrolled && "max-lg:pointer-events-none max-lg:invisible max-lg:opacity-0"
      )}
    >
      <MessageCircle className="size-6" aria-hidden="true" />
    </a>
  );
}
