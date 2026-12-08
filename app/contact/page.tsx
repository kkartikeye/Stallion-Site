import { ContactForm } from "@/components/contact-form";
import { PageHeader } from "@/components/kit/page-header";
import { Tick } from "@/components/kit/tick";
import { createPageMetadata } from "@/lib/metadata";
import { plantAddress, plants, rfqChecklist, siteConfig } from "@/lib/site";

export const metadata = createPageMetadata({
  title: "Send an RFQ",
  description:
    "Send a drawing for a quote, or call or email Stallion Auto Parts. We reply within 1 working day. Both plants are on Chinhat–Dewa Road, Lucknow.",
  path: "/contact",
  image: "/images/plant/plant-1.jpg",
});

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
    params?.product && !params.message ? `I would like a quote for ${params.product}.` : params?.message;
  const defaultValues = params
    ? {
        inquiryType: params.inquiryType ?? (params.product ? "Request a Quote" : undefined),
        message: fallbackMessage,
        phone: params.phone,
        productFamily: params.productFamily,
        quantity: params.quantity,
      }
    : undefined;

  return (
    <>
      <PageHeader
        label="Contact"
        title="Send an RFQ"
        intro={`Send the drawing and requirement. We reply with a quote or questions within ${siteConfig.replyTime}.`}
      />

      <section className="container-site pb-16 sm:pb-24">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:items-start">
          <div className="min-w-0 border border-hairline p-5 sm:p-8">
            <p className="label mb-6">Request for quotation</p>
            <ContactForm defaultValues={defaultValues} />
          </div>

          <aside className="min-w-0 space-y-10">
            <div>
              <p className="label">Include with the RFQ</p>
              <ul className="mt-4 space-y-2.5">
                {rfqChecklist.map((item) => (
                  <li key={item} className="flex gap-3 text-[0.9375rem] leading-6 text-ink">
                    <Tick className="mt-1 h-4 w-4" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="border-t border-hairline pt-6">
              <p className="label">Phone and email</p>
              <p className="mt-3">
                <a href={`tel:${siteConfig.phoneHref}`} className="font-mono text-xl text-steel hover:text-steel-deep">
                  {siteConfig.phone}
                </a>
              </p>
              <p className="mt-1">
                <a href={`mailto:${siteConfig.email}`} className="text-link break-all">
                  {siteConfig.email}
                </a>
              </p>
            </div>

            <div className="border-t border-hairline pt-6">
              <p className="label">Addresses</p>
              <ul className="mt-3 space-y-4 text-[0.9375rem] leading-6">
                {plants.map((plant) => (
                  <li key={plant.name}>
                    <p className="text-ink">{plant.name}</p>
                    <p className="text-graphite">{plantAddress(plant)}</p>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border-t border-hairline pt-6">
              <p className="label">Company</p>
              <p className="mt-3 text-ink">{siteConfig.legalName}</p>
              <p className="font-mono text-[0.875rem] text-graphite">GST {siteConfig.gstNumber}</p>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
