import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import type { Collection } from "@/types/catalog";

/** Side by side on phones, stacked from sm up. */
export function CollectionCard({ collection }: { collection: Collection }) {
  const count = collection.products.length;

  return (
    <Link
      href={`/collections/${collection.categorySlug}/${collection.slug}`}
      className="group grid h-full grid-cols-[42%_1fr] bg-card focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold sm:flex sm:flex-col"
    >
      <div className="relative min-h-44 overflow-hidden bg-clay sm:aspect-4/3">
        <Image
          src={collection.heroImage.src}
          alt={collection.heroImage.alt}
          fill
          placeholder={collection.heroImage.blurDataURL ? "blur" : "empty"}
          blurDataURL={collection.heroImage.blurDataURL}
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 42vw"
          style={{ objectPosition: collection.heroImage.position }}
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
        />
      </div>
      <div className="flex flex-col border-l-2 border-gold p-4 sm:flex-1 sm:border-t-2 sm:border-l-0 sm:p-5">
        <h3 className="font-heading text-xl leading-snug text-charcoal group-hover:text-walnut">
          {collection.name}
        </h3>
        <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{collection.tagline}</p>
        <span className="mt-auto flex items-center gap-1.5 pt-3 text-sm font-medium text-walnut">
          {count > 0 ? `${count} ${count === 1 ? "piece" : "pieces"}` : "See the work"}
          <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
        </span>
      </div>
    </Link>
  );
}
