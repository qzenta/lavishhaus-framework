import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { Hero } from "@/components/shared/hero";
import { CollectionGrid } from "@/components/shared/collection-grid";
import { CtaSection } from "@/components/shared/cta-section";
import { CategoryCard } from "@/components/shared/category-card";
import { CustomTile } from "@/components/shared/custom-tile";
import { GalleryLightbox } from "@/components/shared/gallery-lightbox";
import { PieceCard } from "@/components/shared/piece-card";
import { Rail } from "@/components/shared/rail";
import { SectionHeading } from "@/components/shared/section-heading";
import { categories, getCategoryBySlug, visibleCategories } from "@/content/categories";
import { allPieces, getCollectionsByCategory } from "@/content/collections";
import { siteConfig } from "@/config/site";

export function generateStaticParams() {
  return categories.map((category) => ({ category: category.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string }>;
}): Promise<Metadata> {
  const { category: categorySlug } = await params;
  const category = getCategoryBySlug(categorySlug);

  if (!category) return {};

  return {
    title: category.name,
    description: category.description,
    alternates: { canonical: `/collections/${category.slug}` },
    // Hidden categories have no photography yet; keep them out of search.
    robots: category.hidden ? { index: false, follow: true } : undefined,
    openGraph: {
      title: `${category.name} | ${siteConfig.name}`,
      description: category.description,
      images: category.heroImage ? [category.heroImage.src] : undefined,
    },
  };
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category: categorySlug } = await params;
  const category = getCategoryBySlug(categorySlug);

  if (!category) notFound();

  const collectionsInCategory = getCollectionsByCategory(category.slug);
  const pieces = allPieces.filter(({ collection }) => collection.categorySlug === category.slug);
  const only = collectionsInCategory.length === 1 ? collectionsInCategory[0] : undefined;
  const otherRooms = visibleCategories.filter((c) => c.slug !== category.slug);

  return (
    <div>
      <Hero
        title={category.name}
        description={category.description}
        image={category.heroImage}
        breadcrumbs={[
          { name: "Collections", href: "/collections" },
          { name: category.name, href: `/collections/${category.slug}` },
        ]}
      />

      {collectionsInCategory.length > 1 ? (
        <section className="bg-sand">
          <div className="mx-auto max-w-7xl px-5 py-8 sm:px-6 lg:px-8 lg:py-14">
            <CollectionGrid collections={collectionsInCategory} />
          </div>
        </section>
      ) : null}

      {pieces.length > 0 ? (
        <section className="border-t-2 border-gold/60 bg-clay">
          <div className="mx-auto max-w-7xl px-5 py-10 sm:px-6 lg:px-8 lg:py-16">
            <SectionHeading
              eyebrow={only ? only.name : "Every piece"}
              title={only ? only.tagline : `For your ${category.name.toLowerCase()}`}
            />
            <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-3">
              {pieces.map((piece) => (
                <PieceCard key={piece.product.slug} piece={piece} compact />
              ))}
              {pieces.length % 2 === 1 ? <CustomTile className="lg:hidden" /> : null}
              {pieces.length % 3 !== 0 ? (
                <CustomTile className={pieces.length % 3 === 1 ? "hidden lg:col-span-2 lg:flex" : "hidden lg:flex"} />
              ) : null}
            </div>
          </div>
        </section>
      ) : null}

      {only && only.products.length === 0 ? (
        <section className="bg-clay">
          <div className="mx-auto max-w-7xl px-5 py-10 sm:px-6 lg:px-8 lg:py-16">
            <SectionHeading eyebrow={only.name} title={only.tagline} description={only.description} />
            <div className="mt-6">
              <GalleryLightbox images={only.gallery} />
            </div>
          </div>
        </section>
      ) : null}

      <section className="bg-sand">
        <div className="mx-auto max-w-7xl px-5 py-10 sm:px-6 lg:px-8 lg:py-14">
          <SectionHeading eyebrow="Keep browsing" title="Other rooms" />
          <Rail label="Other rooms" className="mt-6">
            {otherRooms.map((room) => (
              <li key={room.slug} className="w-[44%] shrink-0 snap-start sm:w-60">
                <CategoryCard category={room} />
              </li>
            ))}
          </Rail>
        </div>
      </section>

      <CtaSection
        title={
          category.slug === "custom-furniture"
            ? "Have something in mind?"
            : `Considering a piece for your ${category.name.toLowerCase()}?`
        }
        description="Tell us what you have in mind and we'll be in touch to discuss sizes, finishes and a no-obligation quote."
        image={category.heroImage}
        primaryCta={{
          label: "Request a Quote",
          href: only ? `/quote?collection=${only.slug}` : "/quote",
        }}
        secondaryCta={{ label: "Contact Us", href: "/contact" }}
      />
    </div>
  );
}
