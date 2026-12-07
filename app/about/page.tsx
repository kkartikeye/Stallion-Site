import {
  BadgeCheck,
  Boxes,
  Building2,
  Compass,
  Cog,
  Crosshair,
  Factory,
  HeartHandshake,
  ShieldCheck,
  TrendingUp,
  Users,
} from "lucide-react";
import Image from "next/image";
import { PageHero } from "@/components/page-hero";
import { KeyedImage } from "@/components/keyed-image";
import { createPageMetadata } from "@/lib/metadata";
import { siteConfig, yearsInBusiness } from "@/lib/site";

export const metadata = createPageMetadata({
  title: "About Us",
  description:
    "Stallion Auto Parts was founded in Lucknow in 1995. Two plants make machined components, sheet-metal parts and assemblies for commercial-vehicle, railway and defence customers.",
  path: "/about",
  image: "/images/workforce-thumbsup.png",
});

const companyHighlights = [
  {
    value: `${yearsInBusiness()} Years`,
    label: "In Manufacturing",
    icon: Building2,
  },
  {
    value: "5,200 m²",
    label: "Manufacturing space, both plants",
    icon: Boxes,
  },
  {
    value: "2 Plants",
    label: "Chinhat–Dewa Road, Lucknow",
    icon: Factory,
  },
  {
    value: "ISO 9001 and IATF 16949",
    label: "Certified",
    icon: BadgeCheck,
  },
];

const operatingStrengths = [
  {
    title: "In-house processes",
    description:
      "CNC machining, grinding, induction hardening, sheet-metal fabrication, welding and assembly all run in our own plants.",
    icon: Cog,
  },
  {
    title: "Practical production discipline",
    description:
      "Go/no-go gauges at each operation, kanban supply and kaizen routines on the shop floor, and a root cause and corrective action for every non-conformance.",
    icon: BadgeCheck,
  },
  {
    title: "Built to your drawing",
    description:
      "Tooling, fixtures and machining routes are set up around each customer's drawing, material specification and batch size.",
    icon: Users,
  },
];

const coreValues = [
  {
    title: "Engineering Discipline",
    icon: Cog,
  },
  {
    title: "Customer Trust",
    icon: HeartHandshake,
  },
  {
    title: "Continuous Improvement",
    icon: TrendingUp,
  },
  {
    title: "Responsible Partnership",
    icon: ShieldCheck,
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        title="About Us"
        description={`${yearsInBusiness()} years of machining, fabrication and assembly in Lucknow, India, for commercial-vehicle, railway, defence and industrial customers.`}
        imageSrc="/images/workforce-thumbsup.png"
        imageAlt="Stallion Auto Parts team members standing together at the facility"
        tertiaryAction={{
          href: `tel:${siteConfig.phoneHref}`,
          label: "Call Sales",
          icon: "phone",
        }}
      />

      <section className="section-space">
        <div className="container-site grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-slate-500">
              Who We Are
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-950 md:text-4xl">
              Who We Are and What We Make
            </h2>
            <p className="mt-5 max-w-xl text-base leading-7 text-slate-600">
              Machined components, sheet-metal parts and welded sub-assemblies, made to customer
              drawings in two plants in Lucknow.
            </p>

            <div className="mt-8 flex justify-start">
              <KeyedImage
                src="/images/make_in_india_logo_clean.png"
                alt="Make in India"
                className="block h-auto w-[240px] sm:w-[300px] lg:w-[340px]"
              />
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {companyHighlights.map((item) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.label}
                    className="min-w-0 rounded-[1.4rem] border border-slate-200 bg-white p-4 shadow-sm sm:p-5"
                  >
                    <div className="mb-3 inline-flex h-9 w-9 items-center justify-center rounded-2xl bg-slate-950 text-white sm:mb-4 sm:h-10 sm:w-10">
                      <Icon className="h-4 w-4" strokeWidth={1.9} />
                    </div>
                    <div className="break-words text-lg font-semibold leading-tight tracking-tight text-slate-950 sm:text-xl">
                      {item.value}
                    </div>
                    <div className="mt-1 break-words text-xs font-medium uppercase tracking-[0.12em] text-slate-500 sm:text-sm">
                      {item.label}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="space-y-5 text-base leading-8 text-slate-600 md:text-lg lg:pt-20 xl:pt-24">
            <p>
              Stallion Auto Parts was founded in 1995 by Late V.K. Khanna — an engineer who set
              out to build a serious Indian manufacturing business grounded in precision, process
              discipline, and a practical approach to customer requirements. His engineering
              background shaped a core identity that has never changed: a manufacturer that earns
              customer trust through consistent execution, not claims.
            </p>
            <p>
              Over three decades the company has grown into a production partner for customers who
              value repeatability, practical problem-solving and long-term supply. Today, under
              Managing Director Bharat Khanna, Stallion supplies vehicle manufacturers, Tier-1
              suppliers, defence factories, Indian Railways and industrial buyers.
            </p>
            <p>
              Our operations are spread across two plants on Chinhat–Dewa Road. Plant 1 handles
              CNC turning and machining, grinding, spline rolling and induction hardening. Plant 2
              handles sheet-metal cutting, pressing, bending, welding and assembly. Our quality
              system is certified to ISO 9001 and IATF 16949.
            </p>

            <div className="grid gap-4 pt-2 md:grid-cols-2">
              <div className="rounded-3xl border border-slate-200 bg-slate-50 p-5">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-slate-950 text-white">
                  <Compass className="h-4 w-4" strokeWidth={1.9} />
                </div>
                <div className="mt-4 text-sm font-medium uppercase tracking-[0.16em] text-slate-500">
                  Vision
                </div>
                <p className="mt-3 text-base leading-7 text-slate-700">
                  To be the manufacturing partner customers rely on for precision components,
                  disciplined execution, and dependable long-term supply.
                </p>
              </div>
              <div className="rounded-3xl border border-slate-200 bg-slate-50 p-5">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-slate-950 text-white">
                  <Crosshair className="h-4 w-4" strokeWidth={1.9} />
                </div>
                <div className="mt-4 text-sm font-medium uppercase tracking-[0.16em] text-slate-500">
                  Mission
                </div>
                <p className="mt-3 text-base leading-7 text-slate-700">
                  To manufacture precision components with consistent quality, strengthen
                  production capability through continuous improvement, and support customers with
                  responsive, reliable execution.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-space">
        <div className="container-site grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-start">
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-slate-500">
              How We Operate
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-950 md:text-4xl">
              How We Work on a New Part
            </h2>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-600">
              We agree critical features at drawing review, build fixtures in our own tool room,
              and sign off the first part before the batch runs. One BFW VMC is kept for new-part
              development and PPAP runs.
            </p>
            <div className="mt-6">
              <div className="text-sm font-medium uppercase tracking-[0.16em] text-slate-500">
                Core Values
              </div>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {coreValues.map((item) => (
                  <div
                    key={item.title}
                    className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-medium text-slate-800"
                  >
                    <div className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-2xl bg-slate-950 text-white">
                      <item.icon className="h-4 w-4" strokeWidth={1.9} />
                    </div>
                    <div>{item.title}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="grid gap-5">
            {operatingStrengths.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="rounded-3xl border border-slate-200 p-7"
                >
                  <div className="flex items-start gap-4">
                    <div className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-slate-100 text-slate-900">
                      <Icon className="h-5 w-5" strokeWidth={1.8} />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold tracking-tight text-slate-950">
                        {item.title}
                      </h3>
                      <p className="mt-3 text-base leading-7 text-slate-600">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-slate-950 py-14 text-white sm:py-16 md:py-[4.5rem]">
        <div className="container-site grid gap-9 lg:grid-cols-[1.05fr_0.95fr] lg:items-center xl:gap-12">
          <div className="max-w-2xl">
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-slate-400">
              Leadership Approach
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight md:text-4xl">
              Leadership shaped by engineering judgment, manufacturing discipline, and long-term customer relationships.
            </h2>
            <p className="mt-5 max-w-xl text-base leading-7 text-slate-300 sm:text-lg sm:leading-8">
              Stallion&apos;s leadership approach reflects practical decision-making, disciplined
              manufacturing, and dependable customer support built on the engineering-led
              foundation established by Late V.K. Khanna.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-2 md:auto-rows-fr">
            <div className="rounded-3xl border border-white/10 bg-white/5 p-6 md:col-span-2 sm:p-7">
              <div className="grid gap-5 sm:grid-cols-[6.75rem_minmax(0,1fr)] sm:items-center">
                <div className="relative h-44 w-full overflow-hidden rounded-2xl border border-white/10 bg-white/10 sm:h-[6.75rem] sm:w-[6.75rem]">
                  <Image
                    src="/images/bharat-khanna.jpeg"
                    alt="Bharat Khanna"
                    fill
                    sizes="(max-width: 640px) 100vw, 108px"
                    className="object-cover"
                  />
                </div>
                <div>
                  <div className="text-sm font-medium uppercase tracking-[0.16em] text-slate-400">
                    Managing Director
                  </div>
                  <div className="mt-3 text-2xl font-semibold text-white">
                    Bharat Khanna
                  </div>
                  <p className="mt-3 text-base leading-7 text-slate-300">
                    As Managing Director, he carries forward a focus on disciplined manufacturing,
                    practical execution, and long-term customer relationships built on trust.
                  </p>
                </div>
              </div>
            </div>
            <div className="h-full rounded-3xl border border-white/10 bg-white/5 p-6 sm:p-7">
              <div className="text-sm font-medium uppercase tracking-[0.16em] text-slate-400">
                Founder Legacy
              </div>
              <p className="mt-3 text-base leading-7 text-slate-300">
                Founded in 1995 by Late V.K. Khanna, Stallion was built around precision
                manufacturing, drawing-led production, and dependable execution.
              </p>
            </div>
            <div className="h-full rounded-3xl border border-white/10 bg-white/5 p-6 sm:p-7">
              <div className="text-sm font-medium uppercase tracking-[0.16em] text-slate-400">
                Leadership Focus
              </div>
              <p className="mt-3 text-base leading-7 text-slate-300">
                The emphasis remains on steady execution, clear communication, and long-term
                support for customer programs.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
