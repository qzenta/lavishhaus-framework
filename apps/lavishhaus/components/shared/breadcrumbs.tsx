import Link from "next/link";
import { ChevronRight } from "lucide-react";

import { siteConfig } from "@/config/site";
import { breadcrumbJsonLd } from "@/lib/structured-data";
import { cn } from "@/lib/utils";

export interface BreadcrumbItem {
  name: string;
  href: string;
}

export function Breadcrumbs({
  items,
  tone = "light",
}: {
  items: BreadcrumbItem[];
  /** Background the trail sits on. */
  tone?: "light" | "dark";
}) {
  const dark = tone === "dark";
  const link = dark ? "hover:text-ivory" : "hover:text-charcoal";
  return (
    <nav
      aria-label="Breadcrumb"
      className={cn("text-xs sm:text-sm", dark ? "text-ivory/75" : "text-muted-foreground")}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbJsonLd(
              [{ name: "Home", href: "" }, ...items].map((item) => ({
                name: item.name,
                url: `${siteConfig.url}${item.href}`,
              }))
            )
          ),
        }}
      />
      <ol className="flex flex-wrap items-center gap-1.5">
        <li>
          <Link href="/" className={link}>
            Home
          </Link>
        </li>
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          return (
            <li key={item.href} className="flex items-center gap-1.5">
              <ChevronRight className="size-3.5" aria-hidden="true" />
              {isLast ? (
                <span aria-current="page" className={dark ? "text-ivory" : "text-charcoal"}>
                  {item.name}
                </span>
              ) : (
                <Link href={item.href} className={link}>
                  {item.name}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
