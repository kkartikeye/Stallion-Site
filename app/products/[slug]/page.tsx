import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { PartCard } from "@/components/kit/part-card";
import { RfqBand } from "@/components/kit/rfq-band";
import { SectorIcon } from "@/components/kit/sector-icon";
import { Strip } from "@/components/kit/strip";
import { getProductFamily, productFamilies } from "@/lib/catalogue";
import { createPageMetadata } from "@/lib/metadata";
import { sectors } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return productFamilies.map((family) => ({ slug: family.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const family = getProductFamily((await params).slug);
  if (!family) return {};
  return createPageMetadata({
    title: family.title,
    description: family.summary,
    path: `/products/${family.slug}`,
    image: family.coverImage,
  });
}

export default async function ProductFamilyPage({ params }: Props) {
  const family = getProductFamily((await params).slug);
  if (!family) notFound();

  const sector = sectors.find((item) => item.id === family.sector);
  const others = productFamilies.filter((item) => item.slug !== family.slug);

  return (
    <>
      <section className="container-site pt-10 pb-14 sm:pt-14 sm:pb-20">
        <Strip label={sector?.label ?? "Products"} />
        <div className="mt-6">
          <Breadcrumbs items={[{ label: "Products", href: "/products" }, { label: family.title }]} />
        </div>
        <div className="mt-8 flex items-start gap-5">
          <SectorIcon sector={family.sector} className="mt-2 hidden h-9 w-9 shrink-0 sm:block" />
          <div className="min-w-0">
            <h1 className="title-xl">{family.title}</h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-graphite">{family.summary}</p>
          </div>
        </div>

        <ul className="mt-12 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4">
          {family.parts.map((part) => (
            <PartCard key={part.name} part={part} familyTitle={family.title} />
          ))}
        </ul>

        <div className="mt-14 border-t border-hairline pt-6">
          <p className="label">Other families</p>
          <ul className="mt-3 flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:gap-x-8">
            {others.map((item) => (
              <li key={item.slug}>
                <Link href={`/products/${item.slug}`} className="text-link">
                  {item.title} →
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <RfqBand title={`Send a Drawing for ${family.title}`} />
    </>
  );
}
