import Link from "next/link";
import { ArrowRight, Mail, PhoneCall } from "lucide-react";
import { brandSignals, credibilityHighlights, siteConfig } from "@/lib/site";

type ContactCTAVariant = "compact" | "featured";

type ContactCTAProps = {
  variant?: ContactCTAVariant;
};

export function ContactCTA({ variant = "compact" }: ContactCTAProps) {
  if (variant === "compact") {
    return (
      <section className="section-space">
        <div className="container-site">
          <div className="relative overflow-hidden bg-steel px-5 py-8 text-white sm:px-8 sm:py-10 md:px-10">
            <div className="absolute inset-0 bg-steel" />

            <div className="relative flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-3xl">
                <p className="text-sm font-medium font-mono uppercase tracking-[0.08em] text-mist">
                  Request a Quote
                </p>
                <h2 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl md:text-4xl">
                  Send a Drawing for a Quote
                </h2>
                <p className="mt-4 max-w-2xl text-base leading-7 text-haze sm:text-lg sm:leading-8">
                  Send the drawing, material and annual volume. We reply with a quote or
                  questions, typically within 1 business day.
                </p>

                <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm text-haze">
                  {brandSignals.slice(0, 3).map((item) => (
                    <div key={item}>{item}</div>
                  ))}
                </div>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
                <Link
                  href="/contact"
                  className="inline-flex w-full items-center justify-center gap-2 bg-white px-5 py-3 text-sm font-semibold text-steel transition hover:-translate-y-0.5 sm:w-auto"
                >
                  Request a Quote
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="inline-flex w-full items-center justify-center border border-white/15 bg-white/5 px-5 py-3 text-sm font-medium text-white transition hover:bg-white/10 sm:w-auto"
                >
                  Email Us Directly
                </a>
                <a
                  href={`tel:${siteConfig.phoneHref}`}
                  className="inline-flex items-center justify-center gap-2 text-sm text-haze"
                >
                  <PhoneCall className="h-4 w-4" />
                  {siteConfig.phone}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="section-space">
      <div className="container-site">
        <div className="relative overflow-hidden bg-steel px-5 py-8 text-white sm:px-8 sm:py-10 md:px-12 md:py-14">
          <div className="absolute inset-0 bg-steel" />

          <div className="relative grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-center lg:gap-10">
            <div>
              <p className="text-sm font-medium font-mono uppercase tracking-[0.08em] text-mist">
                Request a Quote
              </p>
              <h2 className="mt-3 max-w-3xl text-2xl font-semibold tracking-tight sm:text-3xl md:text-4xl lg:text-5xl">
                Send a Drawing for a Quote
              </h2>
              <p className="mt-5 max-w-2xl text-base leading-7 text-haze sm:text-lg sm:leading-8">
                Send the part drawing, material and heat-treatment specification, annual volume
                and target dates. We reply with a quote or questions, typically within 1 business
                day.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-4">
                <Link
                  href="/contact"
                  className="inline-flex w-full items-center justify-center gap-2 bg-white px-5 py-3 text-sm font-semibold text-steel transition hover:-translate-y-0.5 sm:w-auto sm:justify-start"
                >
                  Request a Quote
                  <ArrowRight className="h-4 w-4" />
                </Link>

                <Link
                  href="/capabilities"
                  className="w-full border border-white/15 bg-white/5 px-5 py-3 text-center text-sm font-medium text-white transition hover:bg-white/10 sm:w-auto"
                >
                  Review Capabilities
                </Link>
              </div>

              <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-haze">
                {brandSignals.map((item) => (
                  <div key={item}>{item}</div>
                ))}
              </div>
            </div>

            <div className="grid gap-4">
              <div className="border border-white/10 bg-white/5 p-5 sm:p-6">
                <div className="text-sm font-medium font-mono uppercase tracking-[0.08em] text-mist">
                  At a Glance
                </div>
                <div className="mt-4 grid gap-4">
                  {credibilityHighlights.map((item) => (
                    <div
                      key={item.label}
                      className="border-t border-white/8 pt-4 first:border-t-0 first:pt-0"
                    >
                      <div className="text-xs font-semibold font-mono uppercase tracking-[0.08em] text-mist">
                        {item.label}
                      </div>
                      <div className="mt-2 text-base leading-7 text-hairline">
                        {item.value}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="border border-white/10 bg-white/5 p-5 sm:p-6">
                <div className="flex items-start gap-4">
                  <div className="inline-flex h-11 w-11 items-center justify-center bg-white/10 text-white">
                    <PhoneCall className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="text-sm font-medium font-mono uppercase tracking-[0.08em] text-mist">
                      Call
                    </div>
                    <a
                      href={`tel:${siteConfig.phoneHref}`}
                      className="mt-2 block text-lg font-semibold text-white"
                    >
                      {siteConfig.phone}
                    </a>
                  </div>
                </div>
              </div>

              <div className="border border-white/10 bg-white/5 p-5 sm:p-6">
                <div className="flex items-start gap-4">
                  <div className="inline-flex h-11 w-11 items-center justify-center bg-white/10 text-white">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="text-sm font-medium font-mono uppercase tracking-[0.08em] text-mist">
                      Email
                    </div>
                    <a
                      href={`mailto:${siteConfig.email}`}
                      className="mt-2 block break-all text-lg font-semibold text-white"
                    >
                      {siteConfig.email}
                    </a>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
