import Image from "next/image";
import Link from "next/link";
import type { Part } from "@/lib/catalogue";

// Catalogue tile: white, outlined, the part photographed whole (contain).
export function PartCard({ part, familyTitle }: { part: Part; familyTitle: string }) {
  const query = new URLSearchParams({ product: part.name, productFamily: familyTitle });

  return (
    <li className="flex flex-col border border-hairline bg-white">
      <div className="relative aspect-square border-b border-hairline">
        <Image
          src={part.imageSrc}
          alt={part.name}
          fill
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
          className="object-contain p-5"
        />
      </div>
      <div className="flex flex-1 flex-col p-4">
        <h3 className="font-medium leading-snug text-ink">{part.name}</h3>
        {part.route ? <p className="mt-1 font-mono text-[0.8125rem] text-graphite">{part.route}</p> : null}
        <Link href={`/contact?${query}`} className="text-link mt-auto pt-3 text-[0.9375rem]">
          Ask about this part →
        </Link>
      </div>
    </li>
  );
}
