import Link from "next/link";
import { Logo } from "@/components/site-header";
import { productFamilies } from "@/lib/catalogue";
import { certifications, navLinks, plantAddress, plants, siteConfig } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-ink/80">
      <div className="container-site grid grid-cols-1 gap-10 py-12 sm:grid-cols-2 lg:grid-cols-4">
        <div className="min-w-0">
          <Logo />
          <p className="mt-4 text-[0.9375rem] leading-6 text-graphite">
            Machined components, sheet-metal parts and assemblies. Lucknow, since 1995.
          </p>
          <p className="mt-4 font-mono text-[0.8125rem] text-graphite">{certifications.join(" · ")}</p>
        </div>

        <div className="min-w-0">
          <p className="label">Plants</p>
          <ul className="mt-4 space-y-4 text-[0.9375rem] leading-6">
            {plants.map((plant) => (
              <li key={plant.name}>
                <p className="text-ink">{plant.name}</p>
                <p className="text-graphite">{plantAddress(plant)}</p>
              </li>
            ))}
          </ul>
        </div>

        <div className="min-w-0">
          <p className="label">Contact</p>
          <ul className="mt-4 space-y-2 text-[0.9375rem]">
            <li>
              <a href={`tel:${siteConfig.phoneHref}`} className="font-mono text-ink hover:text-steel">
                {siteConfig.phone}
              </a>
            </li>
            <li>
              <a href={`mailto:${siteConfig.email}`} className="break-all text-ink hover:text-steel">
                {siteConfig.email}
              </a>
            </li>
            <li className="pt-2 font-mono text-[0.8125rem] text-graphite">GST {siteConfig.gstNumber}</li>
          </ul>
        </div>

        <div className="min-w-0">
          <p className="label">Pages</p>
          <ul className="mt-4 space-y-2 text-[0.9375rem]">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="text-ink hover:text-steel">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <ul className="mt-5 space-y-2 text-[0.875rem]">
            {productFamilies.map((family) => (
              <li key={family.slug}>
                <Link href={`/products/${family.slug}`} className="text-graphite hover:text-steel">
                  {family.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-hairline">
        <div className="container-site flex flex-col gap-1 py-4 font-mono text-[0.8125rem] text-graphite sm:flex-row sm:justify-between">
          <span>© {new Date().getFullYear()} {siteConfig.legalName}</span>
          <span>{siteConfig.domain}</span>
        </div>
      </div>
    </footer>
  );
}
