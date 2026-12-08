import { Photo } from "@/components/kit/photo";
import { plantAddress, plants } from "@/lib/site";

export function PlantCards() {
  return (
    <div className="mt-10 grid grid-cols-1 gap-10 md:grid-cols-2">
      {plants.map((plant) => (
        <article key={plant.name} className="min-w-0">
          <Photo src={plant.imageSrc} alt={`${plant.name}, exterior`} ratio="aspect-[16/9]" sizes="(min-width: 768px) 50vw, 100vw" />
          <p className="label mt-5">{plant.label}</p>
          <h3 className="mt-2 text-xl text-steel">{plant.name}</h3>
          <p className="mt-2 text-graphite">{plant.work}</p>
          <p className="mt-3 text-[0.9375rem] text-ink">{plantAddress(plant)}</p>
        </article>
      ))}
    </div>
  );
}
