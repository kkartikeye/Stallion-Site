import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { productFamilies } from "@/lib/product-families";

export const metadata: Metadata = {
  title: "Page Not Found",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <section className="section-space">
      <div className="container-site max-w-3xl">
        <p className="text-sm font-medium font-mono uppercase tracking-[0.08em] text-graphite">404</p>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight text-steel sm:text-4xl">
          This page could not be found.
        </h1>
        <p className="mt-4 text-base leading-7 text-graphite sm:text-lg sm:leading-8">
          The link may be out of date. Try one of the product families below, or contact the team
          with your requirement.
        </p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link
            href="/products"
            className="inline-flex items-center justify-center gap-2 bg-steel px-5 py-3 text-sm font-semibold text-white transition hover:bg-steel-deep"
          >
            Browse Products
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center border border-haze px-5 py-3 text-sm font-medium text-ink transition hover:border-ink"
          >
            Contact Us
          </Link>
        </div>

        <ul className="mt-10 grid gap-2 border-t border-hairline pt-6 sm:grid-cols-2">
          {productFamilies.map((family) => (
            <li key={family.slug}>
              <Link
                href={`/products/${family.slug}`}
                className="link-underline text-sm text-graphite hover:text-steel"
              >
                {family.eyebrow}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
