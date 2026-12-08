import { Figure } from "@/components/kit/dimension";
import { PageHeader, Section } from "@/components/kit/page-header";
import { Photo } from "@/components/kit/photo";
import { ProcessFlow } from "@/components/kit/process-flow";
import { RfqBand } from "@/components/kit/rfq-band";
import { SpecTable } from "@/components/kit/spec-table";
import { Certifications } from "@/components/kit/tick";
import { measuringEquipment } from "@/lib/machines";
import { createPageMetadata } from "@/lib/metadata";
import { certifications, inspectionStages } from "@/lib/site";

export const metadata = createPageMetadata({
  title: "Quality",
  description:
    "ISO 9001 and IATF 16949 certified. Six inspection stages from drawing review to dispatch, and critical dimensions measured on an Electronica CNC CMM.",
  path: "/quality",
  image: "/images/machines/emerald-cmm.jpg",
});

export default function QualityPage() {
  return (
    <>
      <PageHeader
        label="Quality"
        title="Inspection From Drawing to Dispatch"
        intro="Every part is checked against the drawing it was made to. The report and material certificates travel with the batch."
      >
        <Certifications items={certifications} className="mt-8" />
      </PageHeader>

      <Section label="Inspection stages" title="Six Stages, One Feedback Loop">
        <div className="mt-10">
          <ProcessFlow
            stages={inspectionStages}
            loopLabel="Non-conformance: root cause found, corrective action fed back into the process"
          />
        </div>
      </Section>

      <Section label="Measurement" title="Measuring Room" tone="paper">
        <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-[1fr_1fr] lg:items-start">
          <div className="min-w-0">
            <Figure value="0.0001 mm" label="CMM least count" note="Electronica Emerald 8106 CNC CMM; measuring volume 800 × 1,000 × 600 mm." />
            <p className="mt-8 max-w-md text-graphite">
              Bores, face runout and hole positions on hubs and brackets are checked on the CMM. Shafts and ground
              bores are gauged before release.
            </p>
          </div>
          <div className="grid min-w-0 grid-cols-2 gap-4">
            <Photo src="/images/machines/emerald-cmm.jpg" alt="Electronica Emerald 8106 CNC coordinate measuring machine" caption="CMM, Plant 1" ratio="aspect-[4/5]" sizes="(min-width: 1024px) 25vw, 50vw" />
            <Photo src="/images/machines/quality-gate-2.jpg" alt="Quality Gate 2 inspection station" caption="Quality Gate 2" ratio="aspect-[4/5]" sizes="(min-width: 1024px) 25vw, 50vw" />
          </div>
        </div>
        <div className="mt-14">
          <h3 className="text-xl text-steel">Measuring Equipment</h3>
          <div className="mt-4">
            <SpecTable table={measuringEquipment} caption="Measuring equipment" />
          </div>
        </div>
        <p className="mt-10 max-w-2xl border-l-2 border-steel pl-4 text-graphite">
          Kaizen and kanban run on the shop floor, so the same part is made the same way batch after batch.
        </p>
      </Section>

      <RfqBand />
    </>
  );
}
