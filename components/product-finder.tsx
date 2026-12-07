"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowRight, PackageSearch, Search, X } from "lucide-react";

export type FinderProduct = {
  name: string;
  familyEyebrow: string;
  familySlug: string;
  productSlug: string;
  imageSrc?: string;
  imageFit?: "contain" | "cover";
};

type ProductFinderProps = {
  products: FinderProduct[];
};

// Discriminated union keeps the filter state explicit and exhaustive.
type FamilyFilter =
  | { kind: "all" }
  | { kind: "family"; slug: string };

function matchesQuery(product: FinderProduct, query: string): boolean {
  if (!query) {
    return true;
  }

  const haystack = `${product.name} ${product.familyEyebrow}`.toLowerCase();

  return query
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean)
    .every((term) => haystack.includes(term));
}

function matchesFamily(product: FinderProduct, filter: FamilyFilter): boolean {
  switch (filter.kind) {
    case "all":
      return true;
    case "family":
      return product.familySlug === filter.slug;
  }
}

// Pure filter pipeline — trivially testable, no component state involved.
export function filterProducts(
  products: FinderProduct[],
  query: string,
  filter: FamilyFilter,
): FinderProduct[] {
  return products.filter(
    (product) => matchesFamily(product, filter) && matchesQuery(product, query),
  );
}

export function ProductFinder({ products }: ProductFinderProps) {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<FamilyFilter>({ kind: "all" });

  const families = useMemo(() => {
    const seen = new Map<string, string>();

    for (const product of products) {
      if (!seen.has(product.familySlug)) {
        seen.set(product.familySlug, product.familyEyebrow);
      }
    }

    return [...seen.entries()].map(([slug, eyebrow]) => ({ slug, eyebrow }));
  }, [products]);

  const results = useMemo(
    () => filterProducts(products, query, filter),
    [products, query, filter],
  );

  const isFiltering = query.trim().length > 0 || filter.kind !== "all";
  const visibleResults = isFiltering ? results : [];

  const chipClass = (active: boolean) =>
    `btn-press inline-flex min-h-10 items-center border px-4 py-2 text-sm font-medium transition ${
      active
        ? "border-steel bg-steel text-white"
        : "border-hairline bg-white text-graphite hover:border-mist hover:text-steel"
    }`;

  return (
    <div className="border border-hairline bg-white p-5 sm:p-7">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <div className="text-xs font-semibold font-mono uppercase tracking-[0.08em] text-graphite">
            Product Finder
          </div>
          <h3 className="mt-2 text-xl font-semibold tracking-tight text-steel sm:text-2xl">
            Search {products.length} representative products
          </h3>
        </div>

        <label className="relative block w-full lg:max-w-sm">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-mist" />
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search by part name or family..."
            aria-label="Search products"
            className="w-full border border-haze py-3 pl-11 pr-10 text-ink outline-none transition focus:border-ink"
          />
          {query ? (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear search"
              className="absolute right-3 top-1/2 inline-flex h-6 w-6 -translate-y-1/2 items-center justify-center text-graphite transition hover:bg-bone hover:text-graphite"
            >
              <X className="h-4 w-4" />
            </button>
          ) : null}
        </label>
      </div>

      <div className="mt-5 flex flex-wrap gap-2" role="group" aria-label="Filter by product family">
        <button
          type="button"
          onClick={() => setFilter({ kind: "all" })}
          aria-pressed={filter.kind === "all"}
          className={chipClass(filter.kind === "all")}
        >
          All Families
        </button>
        {families.map((family) => {
          const active = filter.kind === "family" && filter.slug === family.slug;

          return (
            <button
              key={family.slug}
              type="button"
              onClick={() =>
                setFilter(
                  active ? { kind: "all" } : { kind: "family", slug: family.slug },
                )
              }
              aria-pressed={active}
              className={chipClass(active)}
            >
              {family.eyebrow}
            </button>
          );
        })}
      </div>

      {isFiltering ? (
        <div className="mt-6 border-t border-hairline pt-6" aria-live="polite">
          <div className="text-sm text-graphite">
            {results.length === 0
              ? "No products match — try a different term or family."
              : `${results.length} matching product${results.length === 1 ? "" : "s"}`}
          </div>

          {results.length === 0 ? (
            <div className="mt-4 flex items-center gap-3 border border-dashed border-haze bg-paper px-5 py-6 text-sm text-graphite">
              <PackageSearch className="h-5 w-5 shrink-0 text-mist" />
              Can&apos;t find a specific part? Many drawing-led components aren&apos;t
              listed —{" "}
              <Link href="/contact" className="link-underline font-medium text-ink">
                send us your requirement
              </Link>
              .
            </div>
          ) : (
            <ul className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
              {visibleResults.map((product) => (
                <li key={`${product.familySlug}-${product.productSlug}`}>
                  <Link
                    href={`/products/${product.familySlug}/${product.productSlug}`}
                    className="group card-lift flex items-center gap-4 border border-hairline bg-white p-3 pr-4"
                  >
                    <div
                      className={`relative h-14 w-14 shrink-0 overflow-hidden ${
                        product.imageFit === "contain" ? "bg-white" : "bg-bone"
                      }`}
                    >
                      {product.imageSrc ? (
                        <Image
                          src={product.imageSrc}
                          alt={product.name}
                          fill
                          sizes="56px"
                          className={`card-zoom-image ${
                            product.imageFit === "contain" ? "object-contain p-1" : "object-cover"
                          }`}
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center text-haze">
                          <PackageSearch className="h-5 w-5" />
                        </div>
                      )}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="truncate text-sm font-semibold text-steel">
                        {product.name}
                      </div>
                      <div className="mt-0.5 truncate text-xs text-graphite">
                        {product.familyEyebrow}
                      </div>
                    </div>
                    <ArrowRight className="arrow-nudge h-4 w-4 shrink-0 text-mist" />
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      ) : null}
    </div>
  );
}
