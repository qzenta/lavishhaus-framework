import { siteConfig } from "@/config/site";

export const whatsappHref = (text = "Hi Lavish Haus, I'd like to enquire about a piece.") =>
  `https://wa.me/${siteConfig.contact.whatsapp}?text=${encodeURIComponent(text)}`;

export const telHref = `tel:${siteConfig.contact.phone.replace(/\s/g, "")}`;

export const mapsQuery = encodeURIComponent(
  `${siteConfig.showroom.streetAddress}, ${siteConfig.showroom.addressLocality}, South Africa`
);

export const directionsHref = `https://www.google.com/maps/search/?api=1&query=${mapsQuery}`;
