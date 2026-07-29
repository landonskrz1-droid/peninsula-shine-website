type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  tone?: "dark" | "light";
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  tone = "dark",
}: SectionHeadingProps) {
  const isCenter = align === "center";
  const isLight = tone === "light";

  return (
    <div
      className={`flex flex-col gap-3 ${
        isCenter ? "items-center text-center" : "items-start text-left"
      } ${isCenter ? "mx-auto max-w-2xl" : "max-w-2xl"}`}
    >
      {eyebrow ? (
        <span
          className={`text-xs font-bold uppercase tracking-[0.2em] ${
            isLight ? "text-accent-light" : "text-accent"
          }`}
        >
          {eyebrow}
        </span>
      ) : null}
      <h2
        className={`text-4xl font-extrabold uppercase leading-[0.95] tracking-tight sm:text-5xl md:text-6xl ${
          isLight ? "text-white" : "text-charcoal"
        }`}
      >
        {title}
      </h2>
      {description ? (
        <p
          className={`text-lg font-medium leading-relaxed ${
            isLight ? "text-white/70" : "text-charcoal-soft"
          }`}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
