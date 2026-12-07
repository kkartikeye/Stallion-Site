import { BusFront, Factory, TrainFront, Truck, type LucideIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { CapabilityServices } from "@/components/capability-services";
import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Manufacturing Capabilities",
  description:
    "CNC turning to Ø700 mm, machining centres, grinding, spline rolling, induction hardening, fibre-laser cutting, 400 t pressing, welding and assembly across two plants in Lucknow.",
  path: "/capabilities",
  image: "/images/machine-shop.png",
});

const applicationCards: Array<{
  title: string;
  description: string;
  parts: string[];
  icon: LucideIcon;
}> = [
  {
    title: "Truck and heavy-duty vehicles",
    description:
      "Steering, clutch, driveline and wheel-end components for commercial-vehicle OEMs and their Tier-1 suppliers.",
    parts: ["Steering columns", "Gear shift levers", "Crown wheels", "Wheel hubs"],
    icon: Truck,
  },
  {
    title: "Bus and passenger transport",
    description:
      "Steering column assemblies, pedal assemblies, clutch housings and door hinges for bus programmes.",
    parts: ["Steering assemblies", "Pedal levers", "Clutch housings", "Hinges"],
    icon: BusFront,
  },
  {
    title: "Railway coaches",
    description:
      "Fabricated frames and sheet-metal parts for coach factories, cut, formed and welded in Plant 2.",
    parts: ["Partition and ceiling frames", "Luggage rack frames", "Grille and mesh guard frames", "PAPIS boxes"],
    icon: TrainFront,
  },
  {
    title: "Industrial and build-to-print",
    description:
      "Machined parts made to the customer's drawing, in carbon, alloy and stainless steel, SG iron and cast steel.",
    parts: ["Valve bodies", "Machined flanges", "Stainless steel shafts", "Precision turned parts"],
    icon: Factory,
  },
];

const processCapabilities: Array<{
  group: string;
  rows: Array<{ process: string; capability: string; machines: string }>;
}> = [
  {
    group: "Machining · Plant 1",
    rows: [
      {
        process: "CNC vertical turning",
        capability: "Up to Ø700 mm diameter and 800 mm height",
        machines: "BFW BVL 700H, Diedesheim and Saginaw twin-spindle VTLs",
      },
      {
        process: "CNC turning",
        capability: "Up to Ø550 mm; shafts up to 1,000 mm long",
        machines: "Okuma, HMT, LMW and Ace CNC lathes",
      },
      {
        process: "Machining centres",
        capability: "Vertical, up to 600 × 450 × 400 mm travel; horizontal, 400 × 400 mm pallet",
        machines: "6 BFW Agni BMV 45 VMCs, Chiron FZ 12 W, Leadwell; Famup M400 HMC",
      },
      {
        process: "Machining of castings",
        capability: "SG iron and cast steel; bores to IT7 and Ra 1.6 µm; face runout 0.03 mm; hole position Ø0.10 mm",
        machines: "VTLs and VMCs; Electronica CNC CMM",
      },
    ],
  },
  {
    group: "Finishing and Heat Treatment · Plant 1",
    rows: [
      {
        process: "Grinding",
        capability: "Cylindrical up to Ø270 mm; angular-head with in-process gauging; centreless; surface",
        machines: "Landis with Marposs gauging, Studer, Fortuna",
      },
      {
        process: "Spline rolling and broaching",
        capability: "Cold-rolled splines and serrations up to Ø63 mm; broaching up to Ø60 × 1,000 mm",
        machines: "Praga 180 t spline roller; Klöckner broaches",
      },
      {
        process: "Induction hardening",
        capability: "Ø10–250 mm, case depth 0.5–7.0 mm; tempering and phosphating in-house",
        machines: "3 CNC machines, 100 kW each (Inductotherm, Supertherm)",
      },
    ],
  },
  {
    group: "Sheet Metal, Welding and Assembly · Plant 2",
    rows: [
      {
        process: "Cutting",
        capability: "Fibre laser; plasma up to 40 mm plate; shearing 10 mm × 3,100 mm",
        machines: "Bodor 6 kW fibre laser, Hypertherm HD plasma, CNC shear",
      },
      {
        process: "Pressing and bending",
        capability: "Presses from 20 t to 400 t; press brake 160 t, 3 m; tube bending up to Ø70 mm",
        machines: "Verson 400 t press, CNC press brake, 5-axis CNC tube bender",
      },
      {
        process: "Welding",
        capability: "MIG, TIG and long-reach spot welding",
        machines: "ESAB MIG and TIG sets, 250 kVA spot welder",
      },
      {
        process: "Assembly",
        capability: "Steering columns, pedal assemblies, hinges and welded structures, with bought-out sheet-metal, rubber and plastic parts",
        machines: "Fixtures built in our tool room",
      },
    ],
  },
];

const processShowcaseImages: Array<{
  src: string;
  alt: string;
  label: string;
  fit?: "contain" | "cover";
  imageClassName?: string;
  stageClassName?: string;
}> = [
  {
    src: "/images/agni-gut.png",
    alt: "Agni vertical machining centre on the Stallion Auto Parts shop floor with operator standing beside it",
    label: "In-House CNC Machine",
  },
  {
    src: "/images/shop-floor.png",
    alt: "Operators working at machines on the Stallion Auto Parts shop floor",
    label: "Machine Shop Floor",
  },
  {
    src: "/images/heat-processing.jpg",
    alt: "Industrial heat-processing operation with sparks on a metal component",
    label: "Heat Processing",
  },
];

export default function CapabilitiesPage() {
  return (
    <>
      <PageHero
        title="Capabilities"
        description="Machining, grinding and heat treatment in Plant 1; sheet-metal fabrication, welding and assembly in Plant 2. A part goes from casting, forging, bar or sheet to a finished, inspected sub-assembly without leaving Stallion."
        imageSrc="/images/machine-shop.png"
        imageAlt="Machine shop floor with CNC and production equipment at Stallion Auto Parts"
        imageLegend="Manufacturing Capabilities"
      />

      <section className="section-space">
        <div className="container-site">
          <SectionHeading
            eyebrow="Capability Overview"
            title="Machines in Plants 1 and 2"
            description="The process routes and main machines below are what we run today. Capacities are the largest part each machine takes."
          />

          <div className="mt-10 grid gap-5 lg:grid-cols-[1.1fr_0.9fr] lg:grid-rows-2">
            <div className="overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-sm lg:row-span-2">
              <div className="relative min-h-[320px] bg-slate-100 sm:min-h-[420px] lg:h-full lg:min-h-[560px]">
                <Image
                  src={processShowcaseImages[0].src}
                  alt={processShowcaseImages[0].alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 55vw"
                  className="object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent p-5 sm:p-6">
                  <div className="inline-flex items-center rounded-full border border-white/15 bg-slate-950/70 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-slate-100 backdrop-blur-sm">
                    {processShowcaseImages[0].label}
                  </div>
                </div>
              </div>
            </div>

            <div className="grid gap-5 lg:row-span-2 lg:grid-rows-2">
              {processShowcaseImages.slice(1).map((image) => (
                <div
                  key={image.label}
                  className="overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-sm"
                >
                  <div
                    className={`relative min-h-[220px] bg-slate-100 sm:min-h-[260px] lg:h-full ${
                      image.stageClassName ?? ""
                    }`}
                  >
                    <Image
                      src={image.src}
                      alt={image.alt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 45vw"
                      className={`${image.fit === "contain" ? "object-contain" : "object-cover"} ${
                        image.imageClassName ?? ""
                      }`}
                    />
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent p-5">
                      <div className="inline-flex items-center rounded-full border border-white/15 bg-slate-950/70 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-slate-100 backdrop-blur-sm">
                        {image.label}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="pb-14 sm:pb-16">
        <div className="container-site">
          <h2 className="text-2xl font-semibold tracking-tight text-slate-950 md:text-3xl">
            Process Capability and Main Machines
          </h2>
          <div className="mt-6 space-y-8">
            {processCapabilities.map((group) => (
              <div key={group.group}>
                <div className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
                  {group.group}
                </div>
                <div className="mt-3 overflow-x-auto rounded-2xl border border-slate-200 bg-white">
                  <table className="w-full min-w-[720px] text-left text-sm">
                    <thead className="bg-slate-100 text-xs font-semibold uppercase tracking-[0.12em] text-slate-600">
                      <tr>
                        <th scope="col" className="w-[22%] px-4 py-3">Process</th>
                        <th scope="col" className="w-[43%] px-4 py-3">Capability</th>
                        <th scope="col" className="px-4 py-3">Main machines</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200 text-slate-700">
                      {group.rows.map((row) => (
                        <tr key={row.process} className="align-top">
                          <th scope="row" className="px-4 py-3 font-semibold text-slate-900">
                            {row.process}
                          </th>
                          <td className="px-4 py-3 leading-6">{row.capability}</td>
                          <td className="px-4 py-3 leading-6">{row.machines}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CapabilityServices />

      <section className="section-space">
        <div className="container-site">
          <SectionHeading
            eyebrow="Applications"
            title="Where Our Parts Are Used"
            description="The sectors we supply and typical parts for each."
          />

          <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {applicationCards.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="rounded-[1.8rem] border border-slate-200 bg-white p-6 shadow-sm"
                >
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-950 text-white">
                    <Icon className="h-5 w-5" strokeWidth={1.8} />
                  </div>
                  <h3 className="mt-5 text-lg font-semibold tracking-tight text-slate-950">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-slate-600">{item.description}</p>
                  <div className="mt-5 grid gap-2">
                    {item.parts.map((part) => (
                      <div key={part} className="flex items-start gap-2 text-sm text-slate-700">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-400" />
                        <span>{part}</span>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-8">
            <Link
              href="/products"
              className="inline-flex items-center rounded-xl border border-slate-300 px-5 py-3 text-sm font-medium text-slate-900 transition hover:border-slate-900 hover:bg-slate-50"
            >
              View Product Families
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
