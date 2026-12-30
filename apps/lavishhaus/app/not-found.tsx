import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { CategoryCard } from "@/components/shared/category-card";
import { Button } from "@/components/ui/button";
import { visibleCategories } from "@/content/categories";

export default function NotFound() {
  return (
    <>
      <section className="tufted border-b-2 border-gold/60 bg-cocoa">
        <div className="mx-auto max-w-7xl px-5 py-10 sm:px-6 lg:px-8 lg:py-16">
          <p className="text-xs font-medium tracking-[0.2em] text-gold-muted uppercase">Error 404</p>
          <h1 className="mt-3 font-heading text-4xl text-ivory sm:text-5xl">Page not found</h1>
          <p className="mt-3 max-w-lg leading-relaxed text-ivory/85">
            The page you&apos;re looking for doesn&apos;t exist or may have moved. Pick a room to
            carry on.
          </p>
          <Button asChild className="mt-6 h-12 rounded-none bg-gold px-7 text-warm-black hover:bg-gold-muted">
            <Link href="/">
              Back to the home page
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </Button>
        </div>
      </section>
      <section className="bg-sand">
        <h2 className="sr-only">Rooms</h2>
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-3 px-5 py-8 sm:gap-4 sm:px-6 lg:grid-cols-3 lg:px-8 lg:py-14">
          {visibleCategories.map((category) => (
            <CategoryCard key={category.slug} category={category} />
          ))}
        </div>
      </section>
    </>
  );
}
