import Image from "next/image";
import { CustomerTiles } from "@/components/kit/customers";
import { Figure } from "@/components/kit/dimension";
import { PageHeader, Section } from "@/components/kit/page-header";
import { RfqBand } from "@/components/kit/rfq-band";
import { PlantCards } from "@/components/plant-cards";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "About",
  description:
    "Founded in Lucknow in 1995 by the late V.K. Khanna. Two plants, 5,200 m², supplying vehicle manufacturers, Tier-1 suppliers, defence factories, Indian Railways and industrial buyers.",
  path: "/about",
  image: "/images/plant/plant-1.jpg",
});

export default function AboutPage() {
  return (
    <>
      <PageHeader label="About" title="A Lucknow Manufacturer Since 1995" />

      <section className="container-site pb-14 sm:pb-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="grid min-w-0 grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-1">
            <Figure value="1995" label="Founded in Lucknow" />
            <Figure value="5,200 m²" label="Across both plants" />
          </div>
          <div className="min-w-0 space-y-5 text-lg leading-8 text-graphite">
            <p>
              Stallion Auto Parts was founded in 1995 by the late V.K. Khanna, an engineer who set out to build a
              manufacturing business on process discipline and a practical approach to what customers need.
            </p>
            <p>
              Today, under Managing Director Bharat Khanna, the company supplies vehicle manufacturers, Tier-1
              suppliers, defence factories, Indian Railways and industrial buyers.
            </p>
            <p>
              CNC turning and machining, grinding, induction hardening, sheet-metal fabrication, welding and assembly
              are all done in our own two plants.
            </p>
          </div>
        </div>
      </section>

      <Section label="Leadership" title="Leadership" tone="paper">
        <ul className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <li className="flex items-center gap-5 border border-hairline bg-white p-5">
            <Image src="/images/bharat-khanna.jpeg" alt="Bharat Khanna" width={88} height={88} className="h-22 w-22 shrink-0 object-cover" />
            <div>
              <p className="text-lg text-steel">Bharat Khanna</p>
              <p className="label mt-1">Managing Director</p>
            </div>
          </li>
          <li className="flex items-center gap-5 border border-hairline bg-white p-5">
            <div>
              <p className="text-lg text-steel">Kartikeye Khanna</p>
              <p className="label mt-1">Director</p>
            </div>
          </li>
        </ul>
        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
          <div className="min-w-0 border-t border-steel pt-4">
            <p className="label">Vision</p>
            <p className="mt-3 text-ink">
              To be the manufacturing partner customers depend on for disciplined execution and long-term supply.
            </p>
          </div>
          <div className="min-w-0 border-t border-steel pt-4">
            <p className="label">Mission</p>
            <p className="mt-3 text-ink">
              To make components with consistent quality, add production capability through continuous improvement,
              and answer customers quickly.
            </p>
          </div>
        </div>
      </Section>

      <Section label="Plants" title="Two Plants on Chinhat–Dewa Road">
        <PlantCards />
      </Section>

      <Section label="Customers" title="Who We Supply" tone="paper">
        <div className="mt-10">
          <CustomerTiles />
        </div>
      </Section>

      <RfqBand />
    </>
  );
}
