import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";

import { siteConfig } from "@/config/site";
import { directionsHref, telHref, whatsappHref } from "@/lib/contact-links";

/** The four direct ways to reach the showroom, as large tap targets. */
export function ContactTiles({ whatsappText }: { whatsappText?: string }) {
  const { contact, showroom } = siteConfig;
  const tiles = [
    { icon: MessageCircle, label: "WhatsApp", value: "Send a photo or an idea", href: whatsappHref(whatsappText), external: true },
    { icon: Phone, label: "Call", value: contact.phone, href: telHref },
    { icon: Mail, label: "Email", value: contact.email, href: `mailto:${contact.email}` },
    { icon: MapPin, label: "Directions", value: `${showroom.streetAddress}, Randburg`, href: directionsHref, external: true },
  ];
  return (
    <ul className="grid grid-cols-2 gap-3 lg:grid-cols-4">
      {tiles.map((tile) => (
        <li key={tile.label}>
          <a
            href={tile.href}
            {...(tile.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            className="flex h-full flex-col gap-1 border border-gold/40 bg-warm-black/50 p-4 text-ivory transition-colors hover:border-gold hover:bg-warm-black focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
          >
            <tile.icon className="size-5 text-gold" strokeWidth={1.75} aria-hidden="true" />
            <span className="mt-1 font-heading text-lg">{tile.label}</span>
            <span className="text-xs leading-relaxed [overflow-wrap:anywhere] text-ivory/80 sm:text-sm">{tile.value}</span>
            {tile.external ? <span className="sr-only">(opens in a new tab)</span> : null}
          </a>
        </li>
      ))}
    </ul>
  );
}
