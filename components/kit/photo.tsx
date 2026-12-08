import Image from "next/image";

// Photos are plain rectangles: square corners, no shadow, caption below in mono.
export function Photo({
  src,
  alt,
  caption,
  ratio = "aspect-[4/3]",
  fit = "cover",
  sizes = "(min-width: 1024px) 50vw, 100vw",
  priority = false,
  className = "",
}: {
  src: string;
  alt: string;
  caption?: string;
  ratio?: string;
  fit?: "cover" | "contain";
  sizes?: string;
  priority?: boolean;
  className?: string;
}) {
  return (
    <figure className={`min-w-0 ${className}`}>
      <div className={`relative overflow-hidden ${fit === "contain" ? "border border-hairline bg-white" : "bg-paper"} ${ratio}`}>
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          className={fit === "contain" ? "object-contain p-4" : "object-cover"}
        />
      </div>
      {caption ? <figcaption className="label mt-2.5 normal-case tracking-normal">{caption}</figcaption> : null}
    </figure>
  );
}
