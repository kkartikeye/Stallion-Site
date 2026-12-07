import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Factory, Shield, TrainFront, Truck } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { ProductFinder, type FinderProduct } from "@/components/product-finder";
import { SectionHeading } from "@/components/section-heading";
import { createPageMetadata } from "@/lib/metadata";
import { getProductSlug, productFamilies } from "@/lib/product-families";

export const metadata = createPageMetadata({
  title: "Product Families",
  description:
    "Stallion Auto Parts product families: steering systems, levers and pedals, driveline parts, clutch housings, pulleys and hardware, CNC-machined components, defence components and railway coach components.",
  path: "/products",
  image: "/images/Steering-Column-Assemblies..jpg",
});

const applicationAreas = [
  {
    title: "Commercial Vehicles",
    description:
      "Steering, clutch, lever, pedal, hub and driveline parts for truck and bus OEMs and their Tier-1 suppliers.",
    icon: Truck,
  },
  {
    title: "Railways",
    description:
      "Coach interior frames and the PAPIS box for Modern Coach Factory Raebareli and Rail Coach Factory Kapurthala.",
    icon: TrainFront,
  },
  {
    title: "Defence",
    description:
      "Components for Indian Ordnance Factories and Hindustan Aeronautics Ltd.",
    icon: Shield,
  },
  {
    title: "Industrial",
    description:
      "Valve bodies, flanges, shafts and turned parts made to the customer's drawing for industrial buyers.",
    icon: Factory,
  },
];

const pageSignals = [
  {
    value: String(productFamilies.length),
    label: "Product families",
  },
  {
    value: String(productFamilies.reduce((total, family) => total + family.details.length, 0)),
    label: "Representative products",
  },
  {
    value: "Machining, Fabrication, Assembly",
    label: "Production model",
  },
];

const finderProducts: FinderProduct[] = productFamilies.flatMap((family) =>
  family.details.map((product) => ({
    name: product.name,
    familyEyebrow: family.eyebrow,
    familySlug: family.slug,
    productSlug: getProductSlug(product.name),
    imageSrc: product.imageSrc,
    imageFit: product.imageFit,
  })),
);

export default function ProductsPage() {
  return (
    <>
      <PageHero
        title="Products"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Products" }]}
        description="Machined components, sheet-metal parts and assemblies for commercial-vehicle, railway, defence and industrial customers, all made to customer drawings."
        imageSrc="/images/Steering-Column-Assemblies..jpg"
        imageAlt="Representative steering column assemblies manufactured by Stallion Auto Parts"
        imageLegend="Representative Product Range"
      />

      <section className="section-space">
        <div className="container-site grid gap-12 lg:grid-cols-[0.92fr_1.08fr] lg:items-start">
          <div>
            <SectionHeading
              eyebrow="Product Overview"
              title="Products by Family"
              description="Products are grouped into families by vehicle system and manufacturing route, from steering and lever assemblies to driveline parts and build-to-print CNC components."
            />
          </div>

          <div className="space-y-5 text-lg leading-8 text-graphite">
            <p>
              The range covers steering assemblies, lever and pedal systems, driveline parts,
              clutch housings, engine pulleys and hardware, CNC-machined parts, defence components
              and railway coach components.
            </p>
            <p>
              All parts are made to customer drawings, in carbon, alloy and stainless steel, SG
              iron and cast steel.
            </p>
            <p>
              The products shown are representative. If your part isn’t listed, send the drawing
              and the team will review manufacturing fit.
            </p>
          </div>
        </div>

        <div className="container-site mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {applicationAreas.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="border border-hairline bg-white p-6"
              >
                <div className="mb-5 inline-flex h-12 w-12 items-center justify-center bg-steel text-white">
                  <Icon className="h-5 w-5" strokeWidth={1.8} />
                </div>
                <div className="text-lg font-semibold tracking-tight text-steel">
                  {item.title}
                </div>
                <p className="mt-3 text-base leading-7 text-graphite">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>

        <div className="container-site mt-10 grid gap-4 sm:grid-cols-2 md:grid-cols-3">
          {pageSignals.map((item) => (
            <div
              key={item.label}
              className="border border-hairline bg-paper px-5 py-5"
            >
              <div className="text-2xl font-semibold tracking-tight text-steel">
                {item.value}
              </div>
              <div className="mt-2 text-sm font-medium font-mono uppercase tracking-[0.08em] text-graphite">
                {item.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-paper section-space">
        <div className="container-site">
          <div className="mb-12">
            <ProductFinder products={finderProducts} />
          </div>

          <SectionHeading
            eyebrow="Product Families"
            title="Browse by product family."
            description="Each family page lists representative products with key specifications, materials, and applications."
          />

          <div className="mt-10 grid gap-6 lg:grid-cols-2 xl:grid-cols-3">
            {productFamilies.map((family) => (
              <div
                key={family.slug}
                className="group card-lift overflow-hidden border border-hairline bg-white"
              >
                <div
                  className={`relative aspect-[16/10] overflow-hidden ${
                    family.heroImageFit === "contain" ? "bg-white" : "bg-bone"
                  }`}
                >
                  <Image
                    src={family.heroImageSrc}
                    alt={family.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, (max-width: 1280px) 50vw, 33vw"
                    className={`card-zoom-image ${
                      family.heroImageFit === "contain" ? "object-contain p-6 pb-16" : "object-cover"
                    }`}
                  />
                  <div className="absolute inset-x-0 bottom-0 p-5">
                    <div className="inline-flex items-center border border-white/15 bg-steel px-4 py-2 text-xs font-semibold font-mono uppercase tracking-[0.08em] text-bone backdrop-blur-sm">
                      {family.heroLegend}
                    </div>
                  </div>
                </div>

                <div className="p-6">
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                    <div className="min-w-0">
                      <p className="text-sm font-medium font-mono uppercase tracking-[0.08em] text-graphite">
                        {family.eyebrow}
                      </p>
                      <h2 className="mt-3 text-2xl font-semibold tracking-tight text-steel">
                        {family.overviewTitle}
                      </h2>
                    </div>
                  </div>

                  <p className="mt-4 text-base leading-7 text-graphite">
                    {family.overviewDescription}
                  </p>

                  <div className="mt-5 grid gap-3 sm:grid-cols-2">
                    {family.highlights.slice(0, 2).map((item) => (
                      <div
                        key={item.label}
                        className="border border-hairline bg-paper px-4 py-3"
                      >
                        <div className="text-[10px] font-medium font-mono uppercase tracking-[0.08em] text-graphite">
                          {item.label}
                        </div>
                        <div className="mt-1 text-sm font-medium leading-6 text-ink">
                          {item.value}
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {family.representativeParts.slice(0, 3).map((item) => (
                      <div
                        key={item}
                        className="border border-hairline bg-paper px-3 py-1.5 text-xs font-medium text-graphite"
                      >
                        {item}
                      </div>
                    ))}
                  </div>

                  <div className="mt-6 flex flex-col gap-4 border-t border-hairline pt-5 sm:flex-row sm:items-center sm:justify-between">
                    <div className="text-sm text-graphite">
                      {family.details.length} representative products
                    </div>
                    <Link
                      href={`/products/${family.slug}`}
                      className="btn-press inline-flex w-full items-center justify-center gap-2 bg-steel px-5 py-3 text-sm font-semibold text-white transition sm:w-auto"
                    >
                      View Product Family
                      <ArrowRight className="arrow-nudge h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

    </>
  );
}
