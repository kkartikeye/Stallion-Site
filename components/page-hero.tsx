import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Mail, PhoneCall } from "lucide-react";
import { Breadcrumbs, type BreadcrumbItem } from "@/components/breadcrumbs";
import { brandSignals, siteConfig } from "@/lib/site";

type HeroAction = {
  href: string;
  label: string;
  icon?: "arrow" | "mail" | "phone";
};

type PageHeroProps = {
  title: string;
  description: string;
  breadcrumbs?: BreadcrumbItem[];
  imageSrc?: string;
  imageAlt?: string;
  imageContainerClassName?: string;
  imageClassName?: string;
  imageQuality?: number;
  imageLegend?: string;
  primaryAction?: HeroAction;
  secondaryAction?: HeroAction;
  tertiaryAction?: HeroAction;
};

function ActionIcon({ icon }: { icon?: HeroAction["icon"] }) {
  if (icon === "mail") {
    return <Mail className="h-4 w-4" />;
  }

  if (icon === "phone") {
    return <PhoneCall className="h-4 w-4" />;
  }

  return <ArrowRight className="h-4 w-4" />;
}

function HeroActionLink({
  action,
  className,
}: {
  action: HeroAction;
  className: string;
}) {
  const content = (
    <>
      <span>{action.label}</span>
      <ActionIcon icon={action.icon} />
    </>
  );

  if (action.href.startsWith("/")) {
    return (
      <Link href={action.href} className={className}>
        {content}
      </Link>
    );
  }

  return (
    <a href={action.href} className={className}>
      {content}
    </a>
  );
}

export function PageHero({
  title,
  description,
  breadcrumbs,
  imageSrc,
  imageAlt,
  imageContainerClassName,
  imageClassName,
  imageQuality,
  imageLegend,
  primaryAction = {
    href: "/contact",
    label: "Request a Quote",
    icon: "arrow",
  },
  secondaryAction = {
    href: `mailto:${siteConfig.email}`,
    label: "Email Sales",
    icon: "mail",
  },
  tertiaryAction,
}: PageHeroProps) {
  return (
    <section className="relative overflow-hidden border-b border-hairline bg-steel text-white">
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-steel" />
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent" />
      </div>

      <div
        className={`container-site relative grid gap-8 py-14 sm:gap-10 sm:py-16 md:py-20 ${imageSrc ? "lg:grid-cols-[0.95fr_1.05fr] lg:items-center" : "" }`}
      >
        <div>
          {breadcrumbs && breadcrumbs.length > 0 ? (
            <div className="hero-fade-up mb-5">
              <Breadcrumbs items={breadcrumbs} tone="dark" />
            </div>
          ) : null}

          <h1 className="hero-fade-up hero-fade-up-delay-1 max-w-3xl text-3xl font-semibold leading-tight tracking-tight sm:text-4xl md:text-5xl lg:text-6xl">
            {title}
          </h1>

          <p className="hero-fade-up hero-fade-up-delay-2 mt-5 max-w-2xl text-base leading-7 text-haze sm:text-lg md:text-xl md:leading-8">
            {description}
          </p>

          <div className="hero-fade-up hero-fade-up-delay-3 mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-4">
            <HeroActionLink
              action={primaryAction}
              className="inline-flex w-full items-center justify-center gap-2 bg-white px-5 py-3 text-sm font-semibold text-steel transition hover:-translate-y-0.5 sm:w-auto sm:justify-start"
            />
            <HeroActionLink
              action={secondaryAction}
              className="inline-flex w-full items-center justify-center gap-2 border border-white/15 bg-white/[0.06] px-5 py-3 text-sm font-medium text-white transition hover:bg-white/10 sm:w-auto sm:justify-start"
            />
            {tertiaryAction ? (
              <HeroActionLink
                action={tertiaryAction}
                className="inline-flex w-full items-center justify-center gap-2 border border-white/15 bg-white/[0.06] px-5 py-3 text-sm font-medium text-white transition hover:bg-white/10 sm:w-auto sm:justify-start"
              />
            ) : null}
          </div>

          <div className="hero-fade-up hero-fade-up-delay-4 mt-8 space-y-4">
            <div className="h-px w-24 bg-white" />
            <div className="flex flex-wrap gap-x-4 gap-y-2 text-sm text-haze sm:gap-x-6">
              {brandSignals.slice(0, 3).map((item) => (
                <div key={item}>{item}</div>
              ))}
            </div>
          </div>
        </div>

        {imageSrc ? (
          <div className="relative mx-auto w-full max-w-[680px]">
            <div
              className="hero-fade-up hero-fade-up-delay-3 relative overflow-hidden border border-white/10 bg-white/[0.06] p-3 backdrop-blur-xl sm:p-5"
            >
              <div
                className={`relative min-h-[220px] overflow-hidden border border-white/10 bg-steel-deep sm:min-h-[300px] ${imageContainerClassName ?? "" }`}
              >
                <Image
                  src={imageSrc}
                  alt={imageAlt ?? title}
                  fill
                  priority
                  quality={imageQuality}
                  sizes="(max-width: 1024px) 100vw, 55vw"
                  className={`hero-image-pan ${imageClassName ?? "object-cover"}`}
                />
                <div className="absolute inset-0" />
                {imageLegend ? (
                  <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
                    <div className="inline-flex items-center border border-white/15 bg-steel px-3 py-2 text-[11px] font-semibold font-mono uppercase tracking-[0.08em] text-bone backdrop-blur-sm sm:px-4 sm:text-xs">
                      {imageLegend}
                    </div>
                  </div>
                ) : null}
              </div>
            </div>
          </div>
        ) : null}
      </div>
    </section>
  );
}
