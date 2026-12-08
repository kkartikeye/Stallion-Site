// Dimension line: a Gauge Green rule with end ticks and a centred mono label.
// The only ornament the kit allows, and always tied to a measured figure.
export function DimensionLine({ label, className = "" }: { label: string; className?: string }) {
  return (
    <div className={`flex items-center text-gauge ${className}`}>
      <span aria-hidden="true" className="h-3 w-px bg-gauge" />
      <span aria-hidden="true" className="h-px min-w-3 flex-1 bg-gauge" />
      <span className="min-w-0 px-2.5 text-center font-mono text-[0.8125rem] leading-snug">{label}</span>
      <span aria-hidden="true" className="h-px min-w-3 flex-1 bg-gauge" />
      <span aria-hidden="true" className="h-3 w-px bg-gauge" />
    </div>
  );
}

/** Big number with its dimension line underneath. */
export function Figure({
  value,
  label,
  note,
  size = "lg",
}: {
  value: string;
  label: string;
  note?: string;
  size?: "lg" | "md";
}) {
  return (
    <div className="min-w-0">
      <p className={size === "md" ? "big-number big-number-md" : "big-number"}>{value}</p>
      <DimensionLine label={label} className="mt-4" />
      {note ? <p className="mt-3 text-[0.9375rem] leading-6 text-graphite">{note}</p> : null}
    </div>
  );
}
