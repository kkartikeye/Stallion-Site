import { Figure } from "@/components/kit/dimension";
import { PageHeader, Section } from "@/components/kit/page-header";
import { Photo } from "@/components/kit/photo";
import { RfqBand } from "@/components/kit/rfq-band";
import { SpecTable } from "@/components/kit/spec-table";
import { HubProof } from "@/components/hub-proof";
import { createPageMetadata } from "@/lib/metadata";
import {
  assembliesSupplied,
  castingMachining,
  cncTurning,
  conventionalMachines,
  grinding,
  heatTreatment,
  machiningCentres,
  sheetMetal,
  splineRolling,
  welding,
  type Table,
} from "@/lib/machines";

export const metadata = createPageMetadata({
  title: "Capabilities",
  description:
    "24 CNC turning and machining centres, Ø700 mm turning, induction hardening, a 400 t press, fibre-laser cutting and 32 welding sets across two plants in Lucknow.",
  path: "/capabilities",
  image: "/images/plant/machine-shop.jpg",
});

const figures = [
  { value: "24", label: "CNC turning and machining" },
  { value: "Ø700 mm", label: "Max. turning diameter" },
  { value: "100 kW", label: "3 induction hardeners" },
  { value: "400 t", label: "Largest press" },
  { value: "32", label: "MIG and TIG welding sets" },
];

function Block({ title, note, table, children }: { title: string; note?: string; table?: Table; children?: React.ReactNode }) {
  return (
    <div className="min-w-0">
      <h3 className="text-xl text-steel">{title}</h3>
      {note ? <p className="mt-2 max-w-2xl text-[0.9375rem] text-graphite">{note}</p> : null}
      <div className="mt-4">{table ? <SpecTable table={table} caption={title} /> : null}</div>
      {children}
    </div>
  );
}

const photoSizes = "(min-width: 1024px) 25vw, 50vw";

export default function CapabilitiesPage() {
  return (
    <>
      <PageHeader
        label="Capabilities"
        title="Machines and Capacities"
        intro="Machining in Plant 1, sheet metal and welding in Plant 2. Every figure below is the machine's rated capacity."
      >
        <div className="mt-12 grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-3 lg:grid-cols-5">
          {figures.map((figure) => (
            <Figure key={figure.label} value={figure.value} label={figure.label} size="md" />
          ))}
        </div>
      </PageHeader>

      <Section id="machining" label="Plant 1 · Machining" title="Turning, Machining, Grinding and Hardening" tone="paper">
        <div className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4">
          <Photo src="/images/machines/bfw-bvl-700h.jpg" alt="BFW BVL 700H CNC vertical turning lathe" caption="BFW BVL 700H VTL" ratio="aspect-[3/4]" sizes={photoSizes} />
          <Photo src="/images/machines/bfw-agni-bmv-45.jpg" alt="BFW Agni BMV 45 vertical machining centre" caption="BFW BMV 45 Agni+ VMC" ratio="aspect-[3/4]" sizes={photoSizes} />
          <Photo src="/images/machines/chiron-fz-12-w.jpg" alt="Chiron FZ 12 W twin-pallet machining centre" caption="Chiron FZ 12 W" ratio="aspect-[3/4]" sizes={photoSizes} />
          <Photo src="/images/machines/induction-hardening.jpg" alt="CNC induction hardening machine" caption="Induction hardening" ratio="aspect-[3/4]" sizes={photoSizes} />
        </div>

        <div className="mt-14 space-y-14">
          <Block title="CNC Turning" table={cncTurning} />
          <Block
            title="Machining Centres"
            note="Travel up to 800 × 450 × 500 mm. One BFW VMC is reserved for new-part development and PPAP runs."
            table={machiningCentres}
          />
          <Block title="Grinding" table={grinding} />
          <Block title="Spline Rolling and Broaching" table={splineRolling} />
          <Block title="Heat Treatment and Finishing" note="Coating through partners." table={heatTreatment} />
          <Block title="Conventional Machines">
            <ul className="mt-1 divide-y divide-hairline border-y border-hairline">
              {conventionalMachines.map((item) => (
                <li key={item} className="py-2.5 text-[0.9375rem] text-ink">{item}</li>
              ))}
            </ul>
          </Block>
        </div>
      </Section>

      <Section id="castings" label="Casting machining" title="Machining Castings and Forgings">
        <div className="mt-10">
          <SpecTable table={castingMachining} caption="Casting machining capability" />
        </div>
        <div className="mt-16">
          <p className="label">Proof · Wheel hubs</p>
          <HubProof />
        </div>
      </Section>

      <Section id="sheet-metal" label="Plant 2 · Sheet metal" title="Cutting, Pressing, Bending, Welding and Assembly" tone="paper">
        <div className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-3">
          <Photo src="/images/machines/verson-400-t-press.jpg" alt="Verson 400 t mechanical press" caption="Verson 400 t press" ratio="aspect-[4/5]" sizes={photoSizes} />
          <Photo src="/images/machines/bodor-fibre-laser.jpg" alt="Bodor CNC fibre laser cutting machine" caption="Bodor fibre laser" ratio="aspect-[4/5]" sizes={photoSizes} />
          <Photo src="/images/machines/cnc-press-brake.jpg" alt="CNC hydraulic press brake" caption="CNC press brake, 160 t" ratio="aspect-[4/5]" sizes={photoSizes} />
          <Photo src="/images/machines/cnc-hydraulic-shear.jpg" alt="CNC hydraulic shear" caption="CNC hydraulic shear" ratio="aspect-[4/5]" sizes={photoSizes} />
          <Photo src="/images/machines/esab-mig-sets.jpg" alt="ESAB MIG welding sets" caption="ESAB MIG sets" ratio="aspect-[4/5]" sizes={photoSizes} />
          <Photo src="/images/plant/welding-bay.jpg" alt="Welding bay at Plant 2" caption="Welding bay, Plant 2" ratio="aspect-[4/5]" sizes={photoSizes} />
        </div>
        <div className="mt-14 space-y-14">
          <Block title="Sheet Metal and Tube" table={sheetMetal} />
          <div className="grid grid-cols-1 gap-14">
            <Block title="Welding" table={welding} />
            <Block title="Assemblies Supplied">
              <ul className="mt-1 divide-y divide-hairline border-y border-hairline">
                {assembliesSupplied.map((item) => (
                  <li key={item} className="py-2.5 text-[0.9375rem] text-ink">{item}</li>
                ))}
              </ul>
            </Block>
          </div>
        </div>
      </Section>

      <RfqBand />
    </>
  );
}
