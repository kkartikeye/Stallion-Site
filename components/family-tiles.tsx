import Image from "next/image";
import Link from "next/link";
import { productFamilies } from "@/lib/catalogue";
import { sectors } from "@/lib/site";

export function FamilyTiles() {
  return (
    <ul className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {productFamilies.map((family) => {
        const sector = sectors.find((item) => item.id === family.sector);
        return (
          <li key={family.slug} className="min-w-0">
            <Link href={`/products/${family.slug}`} className="group flex h-full flex-col border border-hairline bg-white transition-colors hover:border-steel">
              <div className="relative aspect-[4/3] border-b border-hairline">
                <Image src={family.coverImage} alt="" fill sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw" className="object-contain p-5" />
              </div>
              <div className="flex flex-1 flex-col p-4">
                <p className="label">{sector?.label}</p>
                <h3 className="mt-2 text-lg leading-snug text-steel">{family.title}</h3>
                <p className="mt-auto pt-3 font-mono text-[0.8125rem] text-graphite">
                  {family.parts.length} parts →
                </p>
              </div>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
