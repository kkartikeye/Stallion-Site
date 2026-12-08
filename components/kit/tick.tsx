// Gauge Green tick, used only for passed/certified.
export function Tick({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true" className={`shrink-0 text-gauge ${className}`}>
      <path d="M2.5 8.5 6.5 12.5 13.5 3.5" fill="none" stroke="currentColor" strokeWidth="2" />
    </svg>
  );
}

export function Certifications({ items, className = "" }: { items: string[]; className?: string }) {
  return (
    <ul className={`flex flex-wrap gap-x-8 gap-y-2 ${className}`}>
      {items.map((item) => (
        <li key={item} className="flex items-center gap-2 text-[0.9375rem] font-medium text-ink">
          <Tick />
          {item}
        </li>
      ))}
    </ul>
  );
}
