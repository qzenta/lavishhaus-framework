import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import type { Category } from "@/types/catalog";

/** Two to a row on phones, so all the rooms fit on about one screen. */
export function CategoryCard({ category }: { category: Category }) {
  return (
    <Link
      href={`/collections/${category.slug}`}
      className="group relative flex aspect-4/5 overflow-hidden bg-cocoa focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
    >
      {category.heroImage ? (
        <Image
          src={category.heroImage.src}
          alt={category.heroImage.alt}
          fill
          placeholder={category.heroImage.blurDataURL ? "blur" : "empty"}
          blurDataURL={category.heroImage.blurDataURL}
          sizes="(min-width: 1024px) 33vw, 50vw"
          style={{ objectPosition: category.heroImage.position }}
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
        />
      ) : null}
      <div className="absolute inset-0 bg-gradient-to-t from-warm-black/95 via-warm-black/30 via-45% to-transparent" />
      <div className="relative mt-auto flex w-full items-end justify-between gap-2 p-3.5 sm:p-6">
        <div>
          <h3 className="font-heading text-xl leading-tight text-ivory sm:text-2xl">{category.name}</h3>
          <p className="mt-1 hidden max-w-[26ch] text-sm text-ivory/80 sm:block">{category.tagline}</p>
        </div>
        <ArrowUpRight
          className="size-5 shrink-0 text-gold transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
          aria-hidden="true"
        />
      </div>
    </Link>
  );
}
