import { Figure } from "@/components/kit/dimension";
import { Photo } from "@/components/kit/photo";

// Wheel-hub case from the capability deck: one measured result, two photos.
export function HubProof() {
  return (
    <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
      <div className="min-w-0">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-1">
          <Figure
            value="8 min 13 s"
            label="VTL cycle time per front hub"
            note="Down from 13 min 30 s (39%) after the BFW BVL 700H was added."
          />
          <Figure value="3,000+" label="Front hubs a month" note="Capacity on the VTL." />
        </div>
        <p className="mt-8 max-w-md text-graphite">
          SG iron 550/6 hubs, turned on the BFW BVL 700H, drilled and tapped on a BFW VMC, and checked by
          bore gauge and CMM.
        </p>
      </div>
      <div className="grid min-w-0 grid-cols-2 gap-4">
        <Photo src="/images/cv/hub-as-cast.jpg" alt="Front hub casting before machining" caption="As cast" ratio="aspect-square" fit="contain" sizes="(min-width: 1024px) 28vw, 50vw" />
        <Photo src="/images/cv/hub-machined.jpg" alt="Front hub after machining" caption="Machined" ratio="aspect-square" fit="contain" sizes="(min-width: 1024px) 28vw, 50vw" />
      </div>
    </div>
  );
}
