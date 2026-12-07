import Image from "next/image";
import Link from "next/link";
import {
  BadgeCheck,
  Building2,
  ClipboardCheck,
  Factory,
  Flame,
  Gauge,
  Layers3,
  RefreshCw,
  Ruler,
  Settings,
  Wrench,
} from "lucide-react";
import { capabilities, products, trustedPartners, yearsInBusiness } from "@/lib/site";
import { createPageMetadata } from "@/lib/metadata";
import { SectionHeading } from "@/components/section-heading";
import { ContactCTA } from "@/components/contact-cta";
import { TrustedPartnersRibbon } from "@/components/trusted-partners-ribbon";

export const metadata = createPageMetadata({
  title: "Stallion Auto Parts | Machined Components, Sheet-Metal Parts and Assemblies, Lucknow",
  absoluteTitle: true,
  description:
    "Stallion Auto Parts machines, fabricates and assembles components for commercial-vehicle, railway and defence customers in two plants in Lucknow, India. ISO 9001 and IATF 16949 certified.",
  path: "/",
});

const capabilityIcons = {
  "CNC Turning and Machining": Settings,
  "Casting and Forging Machining": Factory,
  "Grinding, Spline Rolling and Hardening": Flame,
  "Sheet-Metal Fabrication": Layers3,
  "Welding and Sub-Assembly": Wrench,
  "Inspection and Gauging": Gauge,
};

function getCapabilityIcon(title: string) {
  return capabilityIcons[title as keyof typeof capabilityIcons] ?? Settings;
}

const qualityHighlights = [
  {
    title: "ISO 9001 and IATF 16949 Certified",
    description:
      "Our quality system is certified to ISO 9001 and IATF 16949, the automotive quality standard.",
    icon: BadgeCheck,
  },
  {
    title: "Six Inspection Stages",
    description:
      "Drawing review, incoming material, first-off approval, in-process checks, final inspection and batch records.",
    icon: ClipboardCheck,
  },
  {
    title: "CNC CMM Measurement",
    description:
      "Critical dimensions are measured on an Electronica CNC CMM with an 800 × 1,000 × 600 mm measuring volume.",
    icon: Ruler,
  },
  {
    title: "Kaizen and Kanban",
    description:
      "Shop-floor improvement and kanban routines reduce variability over time. Non-conformances get a root cause and a corrective action.",
    icon: RefreshCw,
  },
];

const aboutHighlights = [
  {
    value: `${yearsInBusiness()} Years`,
    label: "In Manufacturing",
    icon: Building2,
  },
  {
    value: "2 Plants",
    label: "In Lucknow",
    icon: Factory,
  },
  {
    value: "24",
    label: "CNC Machines",
    icon: Settings,
  },
];

export default function HomePage() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-slate-200 bg-slate-950 text-white">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(56,189,248,0.18),transparent_26%),radial-gradient(circle_at_85%_18%,rgba(148,163,184,0.12),transparent_22%),linear-gradient(135deg,#020617_0%,#020617_42%,#0f172a_100%)]" />
          <div className="absolute inset-y-0 right-0 hidden w-[46%] lg:block">
            <Image
              src="/images/stallion-mainImage.png"
              alt=""
              fill
              sizes="46vw"
              className="object-cover opacity-[0.14] grayscale"
            />
            <div className="absolute inset-0 bg-gradient-to-l from-slate-950/20 via-slate-950/55 to-slate-950" />
          </div>
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent" />
        </div>

        <div className="container-site relative grid gap-8 py-12 sm:gap-10 sm:py-16 lg:min-h-[72vh] lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:py-20">
          <div>
            <div className="hero-fade-up inline-flex flex-wrap items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2.5 text-sm font-semibold tracking-wide text-slate-200 backdrop-blur-sm sm:gap-4 sm:px-6 sm:py-3 sm:text-base">
              <span>Commercial Vehicles</span>
              <span className="text-slate-400">•</span>
              <span>Railways</span>
              <span className="text-slate-400">•</span>
              <span>Defence</span>
            </div>

            <h1 className="hero-fade-up hero-fade-up-delay-1 mt-6 max-w-3xl text-4xl font-semibold leading-tight tracking-tight sm:mt-8 sm:text-5xl md:text-6xl lg:text-7xl">
              Machined Components, Sheet-Metal Parts and Assemblies
            </h1>

            <p className="hero-fade-up hero-fade-up-delay-2 mt-5 max-w-2xl text-base leading-7 text-slate-300 sm:mt-6 sm:text-lg md:text-xl md:leading-8">
              We make steering spindles, wheel hubs, steering columns, pedal assemblies and
              welded sub-assemblies to customer drawings, in two plants in Lucknow. Our
              quality system is certified to ISO 9001 and IATF 16949.
            </p>

            <div className="hero-fade-up hero-fade-up-delay-3 mt-8 flex flex-col gap-3 sm:mt-10 sm:flex-row sm:flex-wrap sm:gap-4">
              <Link
                href="/contact"
                className="rounded-xl bg-white px-6 py-3 text-center text-base font-semibold text-slate-900 transition hover:-translate-y-0.5"
              >
                Request a Quote
              </Link>

              <Link
                href="/capabilities"
                className="rounded-xl border border-white/20 bg-white/5 px-6 py-3 text-center text-base font-medium text-white transition hover:bg-white/10"
              >
                View Capabilities
              </Link>
            </div>

          </div>

          <div className="relative mx-auto w-full max-w-[640px]">
            <div className="hero-glow absolute -inset-3 hidden rounded-[2.5rem] bg-gradient-to-br from-sky-400/12 via-transparent to-white/5 blur-2xl sm:block sm:-inset-5" />
            <div className="hero-float absolute -right-4 -top-5 hidden h-20 w-20 rounded-full border border-white/10 bg-white/[0.04] blur-sm sm:block sm:h-28 sm:w-28 sm:-right-6 sm:-top-8" />
            <div className="hero-fade-up hero-fade-up-delay-3 relative overflow-hidden rounded-[1.5rem] border border-white/10 bg-white/[0.06] p-3 shadow-[0_30px_90px_rgba(2,6,23,0.6)] backdrop-blur-xl sm:rounded-[2rem] sm:p-5">
              <div className="relative mb-5 overflow-hidden rounded-[1.5rem] border border-white/10 bg-slate-900/40">
                <div className="relative aspect-[16/10]">
                  <Image
                    src="/images/machine-shop.png"
                    alt="Machine shop at Stallion Auto Parts"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="hero-image-pan object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/20 to-transparent" />
                  <div className="absolute left-3 top-3 inline-flex items-center rounded-full border border-white/15 bg-slate-950/70 px-3 py-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-100 backdrop-blur-sm sm:left-4 sm:top-4 sm:px-4 sm:text-[11px] sm:tracking-[0.18em]">
                    Machine Shop
                  </div>
                  <div className="absolute bottom-3 right-3 rounded-2xl border border-white/10 bg-slate-950/65 px-3 py-2.5 text-right backdrop-blur-sm sm:bottom-4 sm:right-4 sm:px-4 sm:py-3">
                    <div className="text-[10px] font-medium uppercase tracking-[0.22em] text-slate-400">
                      CNC Machines
                    </div>
                    <div className="mt-2 text-lg font-semibold text-white">
                      24 in Plant 1
                    </div>
                  </div>
                </div>
              </div>

              <div className="border-t border-white/10 pt-4">
                <div className="flex flex-wrap items-center gap-3 rounded-[1.35rem] border border-white/10 bg-white/[0.045] px-4 py-4">
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-white/[0.08] text-slate-100">
                    <Building2 className="h-4.5 w-4.5" strokeWidth={1.8} />
                  </div>
                  <div>
                    <div className="text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-400">
                      Two Plants
                    </div>
                    <div className="mt-1 text-base font-medium text-slate-100">
                      Chinhat–Dewa Road, Lucknow, India
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-slate-200 bg-white py-8 sm:py-10">
        <div className="container-site">
          <div className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">
            Customers
          </div>
          <p className="mt-2 max-w-2xl text-base leading-7 text-slate-600">
            We have supplied machined components and assemblies to vehicle manufacturers, their
            Tier-1 suppliers, defence production units, Indian Railways and industrial buyers
            since 1995.
          </p>

          <TrustedPartnersRibbon partners={trustedPartners} />
        </div>
      </section>

      <section className="section-space">
        <div className="container-site grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <div>
            <SectionHeading
              eyebrow="About"
              title="Family-Owned Manufacturer in Lucknow Since 1995"
            />

            <div className="mt-10 overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-sm">
              <div className="relative aspect-[16/10] bg-slate-100">
                <Image
                  src="/images/stallion-entrance.png"
                  alt="Entrance view of Stallion Auto Parts facility"
                  fill
                  sizes="(max-width: 1024px) 100vw, 45vw"
                  className="object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent p-5">
                  <div className="inline-flex items-center rounded-full border border-white/15 bg-slate-950/70 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-slate-100 backdrop-blur-sm">
                    Lucknow Manufacturing Base
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-6 lg:pt-20">
            <div className="space-y-5 text-lg leading-8 text-slate-600">
              <p>
                Stallion Auto Parts was founded in 1995 by the late V.K. Khanna and is run today by
                Managing Director Bharat Khanna.
              </p>
              <p>
                Plant 1 does CNC turning and machining, grinding, spline rolling and induction
                hardening. Plant 2 does laser and plasma cutting, pressing, bending, welding and
                assembly. A part can go from casting, forging, bar or sheet to a finished, inspected
                sub-assembly without leaving Stallion.
              </p>
              <p>
                We work from customer drawings, for new-part development and for repeat series
                supply, and source bought-out items where an assembly needs them.
              </p>
            </div>

            <div>
              <Link
                href="/about"
                className="inline-flex items-center rounded-xl border border-slate-300 px-5 py-3 text-sm font-medium text-slate-900 transition hover:border-slate-900 hover:bg-slate-50"
              >
                Learn More
              </Link>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              {aboutHighlights.map((item) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.label}
                    className="rounded-[1.35rem] border border-slate-200 bg-white p-4 shadow-sm"
                  >
                    <div className="mb-3 inline-flex h-9 w-9 items-center justify-center rounded-2xl bg-slate-950 text-white">
                      <Icon className="h-4 w-4" strokeWidth={1.9} />
                    </div>
                    <div className="text-xl font-semibold tracking-tight text-slate-950">
                      {item.value}
                    </div>
                    <div className="mt-1 text-[11px] font-medium uppercase tracking-[0.16em] text-slate-500 sm:text-xs">
                      {item.label}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-slate-50 section-space">
        <div className="container-site">
          <SectionHeading
            eyebrow="Capabilities"
            title="Processes We Run In-House"
            description="Machining, grinding, induction hardening, sheet-metal fabrication, welding and assembly, across two plants."
          />

          <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {capabilities.map((capability) => {
              const Icon = getCapabilityIcon(capability.title);

              return (
                <div
                  key={capability.title}
                  className="card-lift rounded-3xl border border-slate-200 bg-white p-7 shadow-sm"
                >
                  <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-900 text-white">
                    <Icon className="h-6 w-6" strokeWidth={1.8} />
                  </div>
                  <div className="text-xl font-semibold tracking-tight text-slate-900">
                    {capability.title}
                  </div>
                  <p className="mt-3 text-base leading-7 text-slate-600">
                    {capability.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section-space">
        <div className="container-site">
          <SectionHeading
            eyebrow="Products"
            title="Components We Make"
            description="All parts are made to customer drawings, in carbon, alloy and stainless steel, SG iron and cast steel."
          />

          <div className="mt-10 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
            {products.map((product) => (
              <Link
                key={product.title}
                href={product.href}
                className="group card-lift block overflow-hidden rounded-3xl border border-slate-200 bg-white"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-slate-100">
                  <Image
                    src={product.imageSrc}
                    alt={product.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 25vw"
                    className="card-zoom-image object-cover"
                  />
                </div>
                <div className="p-6">
                  <div className="text-lg font-semibold tracking-tight text-slate-900">
                    {product.title}
                  </div>
                  <p className="mt-3 text-base leading-7 text-slate-600">
                    {product.description}
                  </p>
                </div>
              </Link>
            ))}
          </div>

          <div className="mt-10">
            <Link
              href="/products"
              className="inline-flex items-center rounded-xl border border-slate-300 px-5 py-3 text-sm font-medium text-slate-900 transition hover:border-slate-900 hover:bg-slate-50"
            >
              Explore Product Range
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-slate-950 section-space text-white">
        <div className="container-site grid gap-10 lg:grid-cols-2">
          <div className="space-y-6">
            <SectionHeading
              tone="dark"
              eyebrow="Quality"
              title="How We Check Every Batch"
              description="Every component is inspected against the customer’s drawing and tolerance requirements, and no job leaves without being measured against the specification it was made to."
            />
            <p className="max-w-xl text-lg leading-8 text-slate-300">
              Shafts, ground bores and turned parts are gauged before release, closer-tolerance
              operations have dedicated gauges, and inspection reports and material certificates
              travel with the batch.
            </p>

            <div>
              <Link
                href="/quality"
                className="inline-flex items-center rounded-xl border border-white/15 bg-white/5 px-5 py-3 text-sm font-medium text-white transition hover:bg-white/10"
              >
                Learn About Quality
              </Link>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {qualityHighlights.map((item) => {
              const Icon = item.icon;

              return (
              <div
                key={item.title}
                className="rounded-3xl border border-white/10 bg-white/5 p-6"
              >
                <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 text-white">
                  <Icon className="h-6 w-6" strokeWidth={1.8} />
                </div>
                <div className="text-lg font-semibold text-white">{item.title}</div>
                <p className="mt-3 text-base leading-7 text-slate-300">
                  {item.description}
                </p>
              </div>
              );
            })}
          </div>
        </div>
      </section>

      <ContactCTA variant="featured" />
    </>
  );
}
