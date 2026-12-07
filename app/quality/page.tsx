import { BadgeCheck, ClipboardCheck, Gauge, Settings, Workflow } from "lucide-react";
import Image from "next/image";
import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Quality Systems and Process Control",
  description:
    "Stallion Auto Parts is ISO 9001 and IATF 16949 certified. Six inspection stages from drawing review to dispatch, with critical dimensions measured on an Electronica CNC CMM.",
  path: "/quality",
  image: "/images/shop-floor.jpg",
});

const qualityPrinciples = [
  {
    title: "No Surprises at Final Inspection",
    description:
      "The first part off every batch is measured and signed off before the batch runs, and a go/no-go gauge sits at each operation.",
    icon: Settings,
  },
  {
    title: "Checked Against Customer Drawings",
    description:
      "Every component is inspected against the customer's stated drawings and defined tolerance requirements. No job leaves without being measured against the specification it was made to.",
    icon: ClipboardCheck,
  },
  {
    title: "Measured Before Release",
    description:
      "Shafts, ground bores and turned parts are gauged before release. Closer-tolerance operations have dedicated gauges, and critical dimensions go on the CMM.",
    icon: Gauge,
  },
  {
    title: "Continuous Improvement Habits",
    description:
      "Kaizen and kanban routines on the shop floor reduce variability over time. Each non-conformance gets a root cause, and the corrective action is fed back into the process.",
    icon: Workflow,
  },
];

const certifications = ["ISO 9001 Certified", "IATF 16949 Certified"];

const inspectionStages = [
  { title: "Drawing review", detail: "Feasibility and critical features agreed before quoting" },
  { title: "Incoming material", detail: "Mill certificate checked for every heat" },
  { title: "First-off approval", detail: "First part measured and signed off before the batch" },
  { title: "In-process checks", detail: "Go/no-go gauge at each operation" },
  { title: "Final inspection", detail: "Critical dimensions on the CMM and bore gauges" },
  { title: "Batch records", detail: "Inspection report and material certificates travel with the batch" },
];

const measuringEquipment = [
  { instrument: "CNC coordinate measuring machine", make: "Electronica Emerald 8106", range: "800 × 1,000 × 600 mm", leastCount: "0.0001 mm", qty: 1 },
  { instrument: "Bore gauges", make: "Mitutoyo, Nag", range: "10–250 mm", leastCount: "0.001 mm", qty: 4 },
  { instrument: "Bore setting rings", make: "–", range: "Ø42, 52, 204.5 mm", leastCount: "–", qty: 3 },
  { instrument: "Outside micrometers", make: "Mitutoyo and other", range: "0–100 mm", leastCount: "0.01 mm", qty: 6 },
  { instrument: "Vernier callipers", make: "Mitutoyo", range: "0–300 mm", leastCount: "0.02 mm", qty: 4 },
  { instrument: "Height gauge", make: "Forbes", range: "0–500 mm", leastCount: "0.01 mm", qty: 1 },
  { instrument: "Dial indicators", make: "Forbes, Baker", range: "0–10 mm", leastCount: "0.001 / 0.01 mm", qty: 6 },
  { instrument: "Granite surface plates", make: "GMT", range: "To 1,000 × 1,000 mm", leastCount: "–", qty: 2 },
];

const qualityProcessImage = {
  src: "/images/quality-gate2.png",
  alt: "Operators at machining stations on the Stallion Auto Parts shop floor",
  label: "Shop-Floor Process Control",
};

const cmmImage = {
  src: "/images/enc8106-cmm.jpg",
  alt: "Electronica Emerald 8106 CNC coordinate measuring machine",
  label: "Electronica Emerald CNC CMM",
};

export default function QualityPage() {
  return (
    <>
      <PageHero
        title="Quality"
        description="ISO 9001 and IATF 16949 certified. Six inspection stages from drawing review to dispatch, and critical dimensions measured on a CNC CMM."
        imageSrc="/images/shop-floor.jpg"
        imageAlt="Shop floor inside the Stallion Auto Parts manufacturing facility"
        imageClassName="object-cover object-center"
        imageLegend="Shop Floor"
      />

      <section className="section-space">
        <div className="container-site grid gap-12 lg:grid-cols-[0.92fr_1.08fr] lg:items-start">
          <div>
            <SectionHeading
              eyebrow="Quality Approach"
              title="Quality Is Checked at Every Operation"
              description="Process planning, tooling discipline and in-process checks stop conformity issues before they reach dispatch."
            />
          </div>

          <div className="space-y-5 text-lg leading-8 text-slate-600">
            <p>
              At Stallion, quality is part of everyday operating discipline, not a separate check at
              the end of the line. Every component is inspected against the customer&apos;s drawing
              and tolerance requirements, and no job leaves without being measured against the
              specification it was made to.
            </p>
            <p>
              Shafts, ground bores and turned parts are gauged before release, closer-tolerance
              operations have dedicated gauges, and critical dimensions are measured on a CNC
              coordinate measuring machine.
            </p>
            <p>
              Production issues are handled with practical problem-solving and corrective action
              that is followed through in the process. Kaizen and kanban routines on the shop floor
              reduce variability over time.
            </p>
          </div>
        </div>

        <div className="container-site mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {qualityPrinciples.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-950 text-white">
                  <Icon className="h-5 w-5" strokeWidth={1.8} />
                </div>
                <div className="text-lg font-semibold tracking-tight text-slate-950">
                  {item.title}
                </div>
                <p className="mt-3 text-base leading-7 text-slate-600">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>

        <div className="container-site mt-12 grid gap-5 lg:grid-cols-[1.08fr_0.72fr] lg:items-stretch">
          <div className="overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-sm">
            <div className="relative min-h-[320px] bg-slate-100 sm:min-h-[420px] lg:h-full lg:min-h-[560px]">
              <Image
                src={qualityProcessImage.src}
                alt={qualityProcessImage.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 60vw"
                className="object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent p-5 sm:p-6">
                <div className="inline-flex items-center rounded-full border border-white/15 bg-slate-950/70 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-slate-100 backdrop-blur-sm">
                  {qualityProcessImage.label}
                </div>
              </div>
            </div>
          </div>

          <div className="overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-sm">
            <div className="relative min-h-[340px] bg-white sm:min-h-[440px] lg:min-h-[560px]">
              <Image
                src={cmmImage.src}
                alt={cmmImage.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-contain p-6 pb-20"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent p-5">
                <div className="inline-flex items-center rounded-full border border-white/15 bg-slate-950/70 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-slate-100 backdrop-blur-sm">
                  {cmmImage.label}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-slate-50 section-space">
        <div className="container-site">
          <SectionHeading
            eyebrow="Inspection Flow"
            title="Six Inspection Stages, Drawing to Dispatch"
            description="A non-conformance at any stage gets a root cause, and the corrective action is fed back into the process."
          />

          <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
            {inspectionStages.map((stage, index) => (
              <li key={stage.title} className="rounded-3xl border border-slate-200 bg-white p-6">
                <div className="font-mono text-sm font-semibold text-slate-500">
                  {String(index + 1).padStart(2, "0")}
                </div>
                <h3 className="mt-3 text-lg font-semibold tracking-tight text-slate-950">
                  {stage.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{stage.detail}</p>
              </li>
            ))}
          </ol>

          <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-[0.7fr_1.3fr] lg:items-start">
            <div className="min-w-0">
              <h2 className="text-2xl font-semibold tracking-tight text-slate-950">
                Certifications
              </h2>
              <ul className="mt-5 space-y-3">
                {certifications.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white px-5 py-4 text-base font-semibold text-slate-900"
                  >
                    <BadgeCheck className="h-5 w-5 shrink-0 text-emerald-700" strokeWidth={1.9} aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="min-w-0">
              <h2 className="text-2xl font-semibold tracking-tight text-slate-950">
                Inspection and Measuring Equipment
              </h2>
              <div className="mt-5 overflow-x-auto rounded-2xl border border-slate-200 bg-white">
                <table className="w-full min-w-[640px] text-left text-sm">
                  <thead className="bg-slate-100 text-xs font-semibold uppercase tracking-[0.12em] text-slate-600">
                    <tr>
                      <th scope="col" className="px-4 py-3">Instrument</th>
                      <th scope="col" className="px-4 py-3">Make</th>
                      <th scope="col" className="px-4 py-3">Range</th>
                      <th scope="col" className="px-4 py-3">Least count</th>
                      <th scope="col" className="px-4 py-3 text-right">Qty</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 text-slate-700">
                    {measuringEquipment.map((row) => (
                      <tr key={row.instrument}>
                        <th scope="row" className="px-4 py-3 font-medium text-slate-900">{row.instrument}</th>
                        <td className="px-4 py-3">{row.make}</td>
                        <td className="px-4 py-3 font-mono">{row.range}</td>
                        <td className="px-4 py-3 font-mono">{row.leastCount}</td>
                        <td className="px-4 py-3 text-right font-mono">{row.qty}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
