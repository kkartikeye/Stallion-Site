import Link from "next/link";
import { Figure } from "@/components/kit/dimension";
import { Certifications } from "@/components/kit/tick";
import { CustomerTiles } from "@/components/kit/customers";
import { Section } from "@/components/kit/page-header";
import { Photo } from "@/components/kit/photo";
import { RfqBand } from "@/components/kit/rfq-band";
import { SectorIcon } from "@/components/kit/sector-icon";
import { Strip } from "@/components/kit/strip";
import { FamilyTiles } from "@/components/family-tiles";
import { HubProof } from "@/components/hub-proof";
import { PlantCards } from "@/components/plant-cards";
import { createPageMetadata } from "@/lib/metadata";
import { certifications, keyFigures, sectors, siteConfig } from "@/lib/site";

export const metadata = createPageMetadata({
  title: "Stallion Auto Parts | Machined Components, Sheet-Metal Parts and Assemblies, Lucknow",
  description: siteConfig.description,
  path: "/",
  absoluteTitle: true,
});

export default function HomePage() {
  return (
    <>
      <section className="container-site pt-10 sm:pt-14">
        <Strip label="Lucknow · Since 1995" />
        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-[1.4fr_1fr] lg:items-end">
          <h1 className="title-xl">Machined Components, Sheet-Metal Parts and Assemblies</h1>
          <div className="min-w-0">
            <p className="text-lg leading-8 text-graphite">
              Made to your drawing in two plants in Lucknow, for vehicle, defence, railway and industrial customers.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <Link href="/contact" className="btn-primary">Send an RFQ</Link>
              <Link href="/products" className="btn-secondary">See the Parts</Link>
            </div>
          </div>
        </div>
        <Certifications items={certifications} className="mt-10" />
        <Photo
          src="/images/plant/machine-shop.jpg"
          alt="CNC machine shop at Plant 1"
          caption="Machine shop, Plant 1"
          ratio="aspect-[16/9] sm:aspect-[21/9]"
          sizes="(min-width: 1216px) 1152px, 100vw"
          priority
          className="mt-8"
        />
      </section>

      <section className="container-site py-14 sm:py-20">
        <div className="grid grid-cols-1 gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {keyFigures.map((figure) => (
            <Figure key={figure.label} value={figure.value} label={figure.label} note={figure.note} />
          ))}
        </div>
      </section>

      <Section label="Sectors" title="Four Sectors, One Machine Shop" tone="paper">
        <ul className="mt-10 grid grid-cols-1 gap-px border border-hairline bg-hairline sm:grid-cols-2 lg:grid-cols-4">
          {sectors.map((sector) => (
            <li key={sector.id} className="flex flex-col bg-white p-6">
              <SectorIcon sector={sector.id} />
              <h3 className="mt-5 text-lg leading-snug text-steel">{sector.label}</h3>
              <p className="mt-2 text-[0.9375rem] leading-6 text-graphite">{sector.summary}</p>
              {sector.familySlugs[0] ? (
                <Link href={`/products/${sector.familySlugs[0]}`} className="text-link mt-auto pt-4 text-[0.9375rem]">
                  See the parts →
                </Link>
              ) : (
                <Link href="/capabilities#castings" className="text-link mt-auto pt-4 text-[0.9375rem]">
                  Casting machining →
                </Link>
              )}
            </li>
          ))}
        </ul>
      </Section>

      <Section label="Products" title="Product Families">
        <FamilyTiles />
      </Section>

      <Section label="Proof · Wheel hubs" title="Front Hubs on the BFW BVL 700H" tone="paper">
        <HubProof />
      </Section>

      <Section label="Plants" title="Two Plants on Chinhat–Dewa Road">
        <PlantCards />
        <Link href="/capabilities" className="text-link mt-10 inline-block">Machine lists and capacities →</Link>
      </Section>

      <Section label="Quality" title="Measured Before It Ships" tone="paper">
        <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-[1fr_1fr] lg:items-start">
          <div className="min-w-0">
            <Figure value="0.0001 mm" label="CMM least count" note="Electronica Emerald 8106 CNC CMM, 800 × 1,000 × 600 mm." />
            <p className="mt-8 max-w-md text-graphite">
              First part off every batch is signed off before the batch runs. Inspection report and material
              certificates travel with the batch.
            </p>
            <Link href="/quality" className="text-link mt-5 inline-block">Inspection stages →</Link>
          </div>
          <Photo src="/images/machines/emerald-cmm.jpg" alt="Electronica Emerald CNC coordinate measuring machine" caption="CMM room, Plant 1" ratio="aspect-[4/3]" />
        </div>
      </Section>

      <Section label="Customers" title="Who We Supply">
        <div className="mt-10">
          <CustomerTiles />
        </div>
      </Section>

      <RfqBand />
    </>
  );
}
