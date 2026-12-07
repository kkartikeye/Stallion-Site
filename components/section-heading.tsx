type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description?: string;
  /** Use "dark" when the heading sits on a dark (slate-950) background. */
  tone?: "light" | "dark";
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  tone = "light",
}: SectionHeadingProps) {
  const isDark = tone === "dark";

  return (
    <div className="max-w-3xl">
      <p
        className={`text-xs font-medium uppercase tracking-[0.18em] sm:text-sm sm:tracking-[0.2em] ${
          isDark ? "text-slate-400" : "text-slate-500"
        }`}
      >
        {eyebrow}
      </p>
      <h2
        className={`mt-3 text-2xl font-semibold leading-tight tracking-tight sm:text-3xl md:text-4xl ${
          isDark ? "text-white" : ""
        }`}
      >
        {title}
      </h2>
      {description ? (
        <p
          className={`mt-4 text-base leading-7 md:text-lg md:leading-8 ${
            isDark ? "text-slate-300" : "text-slate-600"
          }`}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
