import { Factory, Shield, TrainFront, Truck } from "lucide-react";
import type { Sector } from "@/lib/site";

const icons = { vehicles: Truck, defence: Shield, railways: TrainFront, industrial: Factory };

export function SectorIcon({ sector, className = "h-7 w-7" }: { sector: Sector; className?: string }) {
  const Icon = icons[sector];
  return <Icon aria-hidden="true" strokeWidth={1.5} className={`text-steel ${className}`} />;
}
