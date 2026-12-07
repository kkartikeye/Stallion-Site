import { Building2, Check, FileBadge2, Mail, MapPin, PhoneCall } from "lucide-react";
import Link from "next/link";
import { ContactForm } from "@/components/contact-form";
import { siteConfig } from "@/lib/site";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Contact Us",
  description:
    "Send a drawing for a quote, or contact Stallion Auto Parts by phone or email. Head office and Plant 1, and Plant 2, are on Chinhat–Dewa Road, Lucknow.",
  path: "/contact",
  image: "/images/stallion-entrance.png",
});

const rfqChecklist = [
  "Part drawing, with 3D model if available",
  "Material, heat treatment and finish specification",
  "Annual volume and batch size",
  "Target dates for samples and series supply",
  "For cast or forged parts: whether blanks are supplied or to be sourced by Stallion",
];

type ContactPageProps = {
  searchParams?: Promise<{
    inquiryType?: string;
    message?: string;
    phone?: string;
    product?: string;
    productFamily?: string;
    quantity?: string;
  }>;
};

export default async function ContactPage({ searchParams }: ContactPageProps) {
  const params = searchParams ? await searchParams : undefined;
  const fallbackMessage =
    params?.product && !params.message
      ? `I would like to discuss ${params.product}.`
      : params?.message;
  const defaultValues = params
    ? {
        inquiryType: params.inquiryType,
        message: fallbackMessage,
        phone: params.phone,
        productFamily: params.productFamily,
        quantity: params.quantity,
      }
    : undefined;

  return (
    <>
      <section className="relative overflow-hidden border-b border-hairline bg-steel text-white">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-steel" />
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent" />
        </div>

        <div className="container-site relative py-14 sm:py-16 md:py-20">
          <div className="max-w-4xl">
            <p className="hero-fade-up hero-fade-up-delay-1 text-sm font-medium font-mono uppercase tracking-[0.08em] text-mist">
              Contact
            </p>
            <h1 className="hero-fade-up hero-fade-up-delay-1 mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl md:text-5xl">
              Send a Drawing for a Quote
            </h1>
            <p className="hero-fade-up hero-fade-up-delay-2 mt-5 max-w-3xl text-base leading-7 text-haze sm:text-lg sm:leading-8">
              Send your drawing and requirement. We review it against our machines and processes
              and reply with a quote or questions, typically within 1 business day.
            </p>

            <div className="hero-fade-up hero-fade-up-delay-3 mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-4">
              <a
                href={`tel:${siteConfig.phoneHref}`}
                className="inline-flex w-full items-center justify-center gap-2 bg-white px-5 py-3 text-sm font-semibold text-steel transition hover:-translate-y-0.5 sm:w-auto"
              >
                <PhoneCall className="h-4 w-4" />
                Call Sales
              </a>
              <a
                href={`mailto:${siteConfig.email}`}
                className="inline-flex w-full items-center justify-center gap-2 border border-white/15 bg-white/[0.06] px-5 py-3 text-sm font-medium text-white transition hover:bg-white/10 sm:w-auto"
              >
                <Mail className="h-4 w-4" />
                Email Us
              </a>
              <Link
                href="/products"
                className="inline-flex w-full items-center justify-center border border-white/15 bg-white/[0.06] px-5 py-3 text-sm font-medium text-hairline transition hover:bg-white/10 sm:w-auto"
              >
                Review Product Families
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section-space">
        <div className="container-site grid gap-8 lg:grid-cols-[0.92fr_1.08fr] lg:items-start">
          <div className="grid gap-6">
            <div className="border border-hairline bg-white p-5 sm:p-8">
              <h2 className="text-xl font-semibold sm:text-2xl">Contact Information</h2>

              <div className="mt-6 space-y-5 text-graphite">
                <div className="flex items-start gap-4">
                  <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center bg-paper text-ink">
                    <Building2 className="h-4 w-4" strokeWidth={1.8} />
                  </div>
                  <div>
                    <div className="text-sm text-graphite">Company</div>
                    <div className="font-medium">Stallion Auto Parts Pvt. Ltd.</div>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center bg-paper text-ink">
                    <FileBadge2 className="h-4 w-4" strokeWidth={1.8} />
                  </div>
                  <div>
                    <div className="text-sm text-graphite">GST Number</div>
                    <div className="font-medium">{siteConfig.gstNumber}</div>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center bg-paper text-ink">
                    <MapPin className="h-4 w-4" strokeWidth={1.8} />
                  </div>
                  <div>
                    <div className="text-sm text-graphite">Addresses</div>
                    <div className="space-y-3">
                      {siteConfig.plants.map((plant) => (
                        <div key={plant.name}>
                          <div className="font-medium text-ink">{plant.name}</div>
                          <div>
                            {plant.streetAddress}, {siteConfig.city} {siteConfig.postalCode},{" "}
                            {siteConfig.region}, India
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center bg-paper text-ink">
                    <PhoneCall className="h-4 w-4" strokeWidth={1.8} />
                  </div>
                  <div>
                    <div className="text-sm text-graphite">Phone</div>
                    <a
                      href={`tel:${siteConfig.phoneHref}`}
                      className="font-medium text-ink transition hover:text-graphite"
                    >
                      {siteConfig.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center bg-paper text-ink">
                    <Mail className="h-4 w-4" strokeWidth={1.8} />
                  </div>
                  <div>
                    <div className="text-sm text-graphite">Email</div>
                    <a
                      href={`mailto:${siteConfig.email}`}
                      className="break-all font-medium text-ink transition hover:text-graphite"
                    >
                      {siteConfig.email}
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="border border-hairline bg-paper p-5 sm:p-8">
              <h2 className="text-xl font-semibold sm:text-2xl">What to Send With an RFQ</h2>
              <ul className="mt-5 space-y-3 text-base leading-7 text-graphite">
                {rfqChecklist.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <Check className="mt-1.5 h-4 w-4 shrink-0 text-ink" strokeWidth={2.2} aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="border border-hairline bg-white p-5 sm:p-8">
            <h2 className="text-xl font-semibold sm:text-2xl">Inquiry Form</h2>
            <p className="mt-3 max-w-2xl text-base leading-7 text-graphite">
              Fill in your requirement below. The team reviews each inquiry directly and responds
              with capability fit, quotation details, or the right next step — typically within
              1 business day.
            </p>

            <ContactForm defaultValues={defaultValues} />
          </div>
        </div>
      </section>
    </>
  );
}
