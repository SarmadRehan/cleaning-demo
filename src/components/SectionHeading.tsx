type SectionHeadingProps = {
  id: string;
  eyebrow: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
  align?: "center" | "left";
  inverted?: boolean;
};

export function SectionHeading({ id, eyebrow, title, intro, align = "center", inverted = false }: SectionHeadingProps) {
  const centered = align === "center";
  return (
    <div className={centered ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      <p className={`text-sm font-bold uppercase tracking-[0.16em] ${inverted ? "text-brand-tint" : "text-brand-strong"}`}>{eyebrow}</p>
      <h2 id={id} className="mt-3 text-balance font-display text-3xl font-bold tracking-tight sm:text-4xl">
        {title}
      </h2>
      {intro && <p className={`mt-4 text-pretty text-lg leading-relaxed ${inverted ? "text-white/80" : "text-muted"}`}>{intro}</p>}
    </div>
  );
}
