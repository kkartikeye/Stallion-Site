"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, BadgeCheck, Factory, Mail, MapPin, PhoneCall } from "lucide-react";
import { productFamilies } from "@/lib/product-families";
import { brandSignals, navLinks, siteConfig } from "@/lib/site";

export function Footer() {
  const pathname = usePathname();
  const isHomePage = pathname === "/";
  const isContactPage = pathname === "/contact";
  const isProductRoute = pathname === "/products" || pathname.startsWith("/products/");

  const footerCta = isProductRoute
    ? {
        eyebrow: "Product RFQ",
        title: "Discuss a product family, drawing, or sourcing requirement.",
        button: "Request Product RFQ",
      }
    : {
        eyebrow: "Stallion Auto Parts",
        title: "Machined components, sheet-metal parts and assemblies, made in Lucknow since 1995.",
        button: "Start an RFQ",
      };

  return (
    <footer className="border-t border-hairline bg-paper">
      <div className="container-site py-12">
        {!isHomePage && !isContactPage ? (
          <div className="bg-steel px-5 py-6 text-white sm:px-8 sm:py-8">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-3xl">
                <div className="text-xs font-medium font-mono uppercase tracking-[0.08em] text-mist sm:text-sm">
                  {footerCta.eyebrow}
                </div>
                <h2 className="mt-3 text-xl font-semibold tracking-tight sm:text-2xl md:text-3xl">
                  {footerCta.title}
                </h2>
                <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-sm text-haze sm:gap-x-6">
                  {brandSignals.map((item) => (
                    <div key={item}>{item}</div>
                  ))}
                </div>
              </div>

              <Link
                href="/contact"
                className="inline-flex items-center gap-2 bg-white px-5 py-3 text-sm font-semibold text-steel transition hover:-translate-y-0.5"
              >
                {footerCta.button}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        ) : null}

        <div className={`${isHomePage ? "mt-0" : "mt-10"} grid gap-8 sm:grid-cols-2 md:gap-10 xl:grid-cols-[1fr_0.6fr_0.95fr_0.9fr_1.15fr]`}>
          <div>
            <div className="flex items-center gap-3">
              <Image
                src={siteConfig.logoPath}
                alt="Stallion Auto Parts logo"
                width={40}
                height={40}
                className="h-9 w-auto shrink-0 object-contain"
              />
              <div className="text-lg font-semibold text-steel">{siteConfig.name}</div>
            </div>
            <p className="mt-3 max-w-sm text-sm leading-7 text-graphite">
              {siteConfig.description}
            </p>
          </div>

          <div>
            <div className="text-sm font-semibold font-mono uppercase tracking-[0.08em] text-graphite">
              Navigation
            </div>
            <div className="mt-4 flex flex-col gap-3">
              {navLinks.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="link-underline w-fit text-sm text-graphite transition hover:text-steel"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <div className="text-sm font-semibold font-mono uppercase tracking-[0.08em] text-graphite">
              Product Families
            </div>
            <div className="mt-4 flex flex-col gap-3">
              {productFamilies.map((family) => (
                <Link
                  key={family.slug}
                  href={`/products/${family.slug}`}
                  className="link-underline w-fit text-sm text-graphite transition hover:text-steel"
                >
                  {family.eyebrow}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <div className="text-sm font-semibold font-mono uppercase tracking-[0.08em] text-graphite">
              At a Glance
            </div>
            <div className="mt-4 space-y-4 text-sm leading-7 text-graphite">
              <div className="inline-flex items-center gap-3">
                <Factory className="h-4 w-4 text-mist" />
                Two plants, 24 CNC machines
              </div>
              <div className="inline-flex items-center gap-3">
                <BadgeCheck className="h-4 w-4 text-mist" />
                ISO 9001 and IATF 16949 certified
              </div>
              <div className="inline-flex items-center gap-3">
                <PhoneCall className="h-4 w-4 text-mist" />
                Send a drawing for a quote
              </div>
            </div>
          </div>

          <div>
            <div className="text-sm font-semibold font-mono uppercase tracking-[0.08em] text-graphite">
              Contact
            </div>
            <div className="mt-4 border border-hairline bg-white p-5">
              <div className="text-sm font-semibold text-steel">{siteConfig.legalName}</div>

              <div className="mt-5 space-y-4 text-sm leading-7 text-graphite">
                <div className="flex items-start gap-3">
                  <div className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center bg-bone text-ink">
                    <MapPin className="h-4 w-4" strokeWidth={1.9} />
                  </div>
                  <div>
                    <div className="text-[11px] font-semibold font-mono uppercase tracking-[0.08em] text-graphite">
                      Addresses
                    </div>
                    {siteConfig.plants.map((plant) => (
                      <div key={plant.name} className="mt-1 text-sm leading-6 text-graphite">
                        <span className="font-medium text-ink">{plant.name}:</span>{" "}
                        {plant.streetAddress}, {siteConfig.city} {siteConfig.postalCode}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center bg-bone text-ink">
                    <PhoneCall className="h-4 w-4" strokeWidth={1.9} />
                  </div>
                  <div>
                    <div className="text-[11px] font-semibold font-mono uppercase tracking-[0.08em] text-graphite">
                      Phone
                    </div>
                    <a
                      href={`tel:${siteConfig.phoneHref}`}
                      className="mt-1 block text-sm font-medium text-ink transition hover:text-graphite"
                    >
                      {siteConfig.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center bg-bone text-ink">
                    <Mail className="h-4 w-4" strokeWidth={1.9} />
                  </div>
                  <div>
                    <div className="text-[11px] font-semibold font-mono uppercase tracking-[0.08em] text-graphite">
                      Email
                    </div>
                    <a
                      href={`mailto:${siteConfig.email}`}
                      className="mt-1 block break-all text-sm font-medium text-ink transition hover:text-graphite"
                    >
                      {siteConfig.email}
                    </a>
                  </div>
                </div>
              </div>

              <Link
                href="/contact"
                className="btn-press mt-5 inline-flex items-center gap-2 bg-steel px-5 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-steel-deep"
              >
                Request a Quote
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-hairline pt-6 text-sm text-graphite sm:flex-row sm:items-center sm:justify-between">
          <div>
            © {new Date().getFullYear()} {siteConfig.legalName} All rights reserved.
          </div>
          <div className="flex flex-wrap gap-x-5 gap-y-1">
            <span>GST: {siteConfig.gstNumber}</span>
            <span>Lucknow, India</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
