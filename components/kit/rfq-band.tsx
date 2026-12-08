import Link from "next/link";
import { siteConfig } from "@/lib/site";

export function RfqBand({ title = "Send a Drawing for a Quote" }: { title?: string }) {
  return (
    <section className="border-t border-hairline">
      <div className="container-site grid grid-cols-1 items-end gap-8 py-14 sm:py-16 lg:grid-cols-[1fr_auto]">
        <div className="min-w-0">
          <p className="label">Request for quotation</p>
          <h2 className="title-lg mt-4">{title}</h2>
          <p className="mt-3 max-w-xl text-graphite">
            Send the drawing, material and annual volume. We reply within {siteConfig.replyTime}.
          </p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Link href="/contact" className="btn-primary">
            Send an RFQ
          </Link>
          <a href={`tel:${siteConfig.phoneHref}`} className="btn-secondary font-mono">
            {siteConfig.phone}
          </a>
        </div>
      </div>
    </section>
  );
}
