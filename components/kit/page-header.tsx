import { Strip } from "@/components/kit/strip";

export function PageHeader({
  label,
  title,
  intro,
  children,
}: {
  label: string;
  title: string;
  intro?: string;
  children?: React.ReactNode;
}) {
  return (
    <section className="container-site pt-10 pb-12 sm:pt-14 sm:pb-16">
      <Strip label={label} />
      <h1 className="title-xl mt-10 max-w-4xl">{title}</h1>
      {intro ? <p className="mt-5 max-w-2xl text-lg leading-8 text-graphite">{intro}</p> : null}
      {children}
    </section>
  );
}

export function Section({
  label,
  title,
  intro,
  id,
  children,
  tone = "white",
}: {
  label: string;
  title?: string;
  intro?: string;
  id?: string;
  children?: React.ReactNode;
  tone?: "white" | "paper";
}) {
  return (
    <section id={id} className={tone === "paper" ? "bg-paper" : ""}>
      <div className="container-site py-14 sm:py-20">
        <Strip label={label} />
        {title ? <h2 className="title-lg mt-8 max-w-3xl">{title}</h2> : null}
        {intro ? <p className="mt-4 max-w-2xl text-graphite">{intro}</p> : null}
        {children}
      </div>
    </section>
  );
}
