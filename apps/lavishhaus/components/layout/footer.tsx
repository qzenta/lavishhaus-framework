import Image from "next/image";
import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";

import { footerNav } from "@/config/nav";
import { siteConfig } from "@/config/site";
import { CookieSettingsButton } from "@/components/shared/consent";
import { FacebookIcon, InstagramIcon } from "@/components/shared/social-icons";

export function Footer() {
  return (
    <footer className="border-t border-gold/40 bg-warm-black text-ivory/80">
      <div className="mx-auto max-w-7xl px-5 pt-10 pb-24 sm:px-6 lg:px-8 lg:py-14">
        <div className="grid grid-cols-2 gap-x-6 gap-y-9 lg:grid-cols-5">
          <div className="col-span-2">
            <Link href="/" className="inline-block">
              <Image
                src="/images/logo-light.png"
                alt={siteConfig.name}
                width={139}
                height={56}
                className="h-14 w-auto"
              />
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-ivory/70">
              {siteConfig.description}
            </p>
            <p className="mt-4 text-xs tracking-wide text-ivory/70 uppercase">
              Made by {siteConfig.manufacturer}
            </p>
          </div>

          <div>
            <h2 className="font-heading text-sm tracking-wide text-ivory uppercase">
              Collections
            </h2>
            <ul className="mt-3 text-sm">
              {footerNav.collections.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="block py-1.5 text-ivory/75 hover:text-gold">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-heading text-sm tracking-wide text-ivory uppercase">
              Company
            </h2>
            <ul className="mt-3 text-sm">
              {footerNav.company.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="block py-1.5 text-ivory/75 hover:text-gold">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-2 border-t border-ivory/10 pt-7 lg:col-span-1 lg:border-t-0 lg:pt-0">
            <h2 className="font-heading text-sm tracking-wide text-ivory uppercase">
              Visit
            </h2>
            <ul className="mt-4 space-y-3 text-sm text-ivory/70">
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 size-4 shrink-0 text-gold" aria-hidden="true" />
                <span>
                  {siteConfig.showroom.streetAddress}, {siteConfig.showroom.addressLocality}
                </span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="size-4 shrink-0 text-gold" aria-hidden="true" />
                <a href={`tel:${siteConfig.contact.phone.replace(/\s/g, "")}`} className="hover:text-gold">
                  {siteConfig.contact.phone}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="size-4 shrink-0 text-gold" aria-hidden="true" />
                <a href={`mailto:${siteConfig.contact.email}`} className="hover:text-gold">
                  {siteConfig.contact.email}
                </a>
              </li>
            </ul>
            {/* Social links render only once the accounts are confirmed (config/site.ts). */}
            {siteConfig.social.instagram || siteConfig.social.facebook ? (
              <div className="mt-5 flex gap-4">
                {siteConfig.social.instagram ? (
                  <a
                    href={siteConfig.social.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Lavish Haus on Instagram (opens in a new tab)"
                    className="block py-1.5 text-ivory/75 hover:text-gold"
                  >
                    <InstagramIcon className="size-5" />
                  </a>
                ) : null}
                {siteConfig.social.facebook ? (
                  <a
                    href={siteConfig.social.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Lavish Haus on Facebook (opens in a new tab)"
                    className="block py-1.5 text-ivory/75 hover:text-gold"
                  >
                    <FacebookIcon className="size-5" />
                  </a>
                ) : null}
              </div>
            ) : null}
          </div>
        </div>

        <div className="mt-9 flex flex-col items-center justify-between gap-4 border-t border-ivory/10 pt-8 text-xs text-ivory/70 sm:flex-row">
          <p>
            &copy; {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
          </p>
          <div className="flex flex-wrap justify-center gap-x-6 gap-y-2">
            {footerNav.legal.map((item) => (
              <Link key={item.href} href={item.href} className="hover:text-gold">
                {item.label}
              </Link>
            ))}
            <CookieSettingsButton className="hover:text-gold" />
            <a
              href="https://qzenta.co.za"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-gold"
            >
              Powered by Qzenta
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
