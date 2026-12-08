// The kit's Strip: a mono label, then a hairline rule. Opens every section.
export function Strip({ label, id }: { label: string; id?: string }) {
  return (
    <div id={id} className="flex items-center gap-4">
      <span className="label shrink-0">{label}</span>
      <span aria-hidden="true" className="h-px flex-1 bg-hairline" />
      <span className="label hidden shrink-0 sm:inline">Stallion Auto Parts</span>
    </div>
  );
}
