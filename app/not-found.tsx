import Link from "next/link";
import type { Metadata } from "next";
import { PageHeader } from "@/components/kit/page-header";
import { productFamilies } from "@/lib/catalogue";

export const metadata: Metadata = {
  title: "Page Not Found",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <PageHeader label="404" title="This Page Could Not Be Found" intro="The link may be out of date. Try a product family below, or send us your requirement.">
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Link href="/products" className="btn-primary">See the Parts</Link>
        <Link href="/contact" className="btn-secondary">Send an RFQ</Link>
      </div>
      <ul className="mt-10 grid gap-2 border-t border-hairline pt-6 sm:grid-cols-2">
        {productFamilies.map((family) => (
          <li key={family.slug}>
            <Link href={`/products/${family.slug}`} className="text-link">{family.title} →</Link>
          </li>
        ))}
      </ul>
    </PageHeader>
  );
}
