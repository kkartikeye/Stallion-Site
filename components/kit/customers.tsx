import Image from "next/image";
import { customerGroups } from "@/lib/site";

// Customer logos in equal outlined white tiles, name below, grouped by sector.
export function CustomerTiles() {
  return (
    <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
      {customerGroups.map((group) => (
        <div key={group.sector} className="min-w-0">
          <p className="label">{group.label}</p>
          <ul className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
            {group.customers.map((customer) => (
              <li key={customer.name} className={customer.wide ? "col-span-2 sm:col-span-3" : ""}>
                <div className="flex h-24 items-center justify-center border border-hairline bg-white px-4">
                  {customer.logoSrc ? (
                    <div className="relative h-14 w-full">
                      <Image
                        src={customer.logoSrc}
                        alt=""
                        fill
                        sizes="200px"
                        className="object-contain"
                      />
                    </div>
                  ) : (
                    <span className="text-center font-semibold leading-snug text-ink">{customer.name}</span>
                  )}
                </div>
                {customer.logoSrc ? <p className="mt-2 text-[0.875rem] leading-5 text-ink">{customer.name}</p> : null}
                {customer.detail ? (
                  <p className="mt-0.5 text-[0.8125rem] leading-5 text-graphite">{customer.detail}</p>
                ) : null}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
