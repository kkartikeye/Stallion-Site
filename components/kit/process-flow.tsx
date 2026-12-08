// Process diagram: numbered Paper boxes joined by Steel Blue arrows, with the
// corrective-action loop as a dashed Gauge Green line.
export function ProcessFlow({
  stages,
  loopLabel,
}: {
  stages: Array<{ title: string; detail: string }>;
  loopLabel: string;
}) {
  return (
    <div>
      <ol className="grid grid-cols-1 gap-y-3 sm:grid-cols-2 lg:grid-cols-6 lg:gap-0">
        {stages.map((stage, index) => (
          <li key={stage.title} className="flex flex-col items-stretch lg:flex-row lg:items-stretch">
            <div className="flex-1 border border-hairline bg-paper p-4">
              <p className="font-mono text-[0.8125rem] text-steel">{String(index + 1).padStart(2, "0")}</p>
              <p className="mt-2 font-medium leading-snug text-ink">{stage.title}</p>
              <p className="mt-1.5 text-[0.875rem] leading-5 text-graphite">{stage.detail}</p>
            </div>
            <svg
              viewBox="0 0 24 24"
              aria-hidden="true"
              className={`mx-auto my-1 h-5 w-5 shrink-0 rotate-90 text-steel sm:hidden lg:mx-1 lg:my-auto lg:block lg:rotate-0 ${
                index === stages.length - 1 ? "hidden lg:invisible" : ""
              }`}
            >
              <path d="M3 12h16M14 7l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.5" />
            </svg>
          </li>
        ))}
      </ol>
      <div className="mt-4 flex items-center gap-3 text-gauge">
        <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5 shrink-0">
          <path d="M20 6v6H5M9 8l-4 4 4 4" fill="none" stroke="currentColor" strokeWidth="1.5" />
        </svg>
        <span aria-hidden="true" className="h-0 flex-1 border-t border-dashed border-gauge" />
        <span className="font-mono text-[0.8125rem] leading-snug">{loopLabel}</span>
      </div>
    </div>
  );
}
