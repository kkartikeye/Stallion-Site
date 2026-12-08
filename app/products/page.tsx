import { FamilyTiles } from "@/components/family-tiles";
import { PageHeader, Section } from "@/components/kit/page-header";
import { RfqBand } from "@/components/kit/rfq-band";
import { productRange } from "@/lib/catalogue";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Products",
  description:
    "Machined castings and forgings, shafts, tubes and sheet-metal parts, defence components and railway coach components, made to the customer's drawing.",
  path: "/products",
});

export default function ProductsPage() {
  return (
    <>
      <PageHeader
        label="Products"
        title="Parts We Make"
        intro="Four product families, each made to the customer's drawing. Open a family to see the parts."
      >
        <FamilyTiles />
      </PageHeader>

      <Section label="Full range" title="Full Range by Vehicle System" tone="paper">
        <div className="mt-10 grid grid-cols-1 gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-5">
          {productRange.map((group) => (
            <div key={group.group} className="min-w-0 border-t border-steel pt-4">
              <h3 className="font-medium text-steel">{group.group}</h3>
              <ul className="mt-3 space-y-1.5 text-[0.9375rem] leading-6 text-graphite">
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      <RfqBand title="Not on the List? Send the Drawing" />
    </>
  );
}
