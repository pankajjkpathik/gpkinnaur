interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  align?: "left" | "center" | "right";
}

export function SectionHeading({ title, subtitle, align = "center" }: SectionHeadingProps) {
  const alignmentClass = {
    left: "text-left items-start",
    center: "text-center items-center",
    right: "text-right items-end",
  };

  return (
    <div className={`flex flex-col mb-12 ${alignmentClass[align]}`}>
      <h2 className="text-3xl md:text-4xl font-heading font-bold text-slate-900 relative pb-4 mb-4">
        {title}
        <span className={`absolute bottom-0 h-1.5 w-20 bg-accent rounded-full ${
          align === "center" ? "left-1/2 -translate-x-1/2" : align === "left" ? "left-0" : "right-0"
        }`} />
      </h2>
      {subtitle && (
        <p className="text-slate-600 max-w-2xl text-lg leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
}
