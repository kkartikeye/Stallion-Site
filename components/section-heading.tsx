type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description?: string;
  /** Use "dark" when the heading sits on a dark (Steel Blue) background. */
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
        className={`text-xs font-medium font-mono uppercase tracking-[0.08em] sm:text-sm ${isDark ? "text-mist" : "text-graphite" }`}
      >
        {eyebrow}
      </p>
      <h2
        className={`mt-3 text-2xl font-semibold leading-tight tracking-tight sm:text-3xl md:text-4xl ${isDark ? "text-white" : "text-steel"}`}
      >
        {title}
      </h2>
      {description ? (
        <p
          className={`mt-4 text-base leading-7 md:text-lg md:leading-8 ${isDark ? "text-haze" : "text-graphite" }`}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
