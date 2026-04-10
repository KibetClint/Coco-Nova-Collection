interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  align?: "left" | "center";
}

const SectionHeading = ({ title, subtitle, align = "center" }: SectionHeadingProps) => {
  return (
    <div className={`mb-10 ${align === "center" ? "text-center" : "text-left"}`}>
      <h2 className="font-heading text-2xl md:text-3xl lg:text-4xl font-bold text-foreground">{title}</h2>
      {subtitle && (
        <p className="mt-3 text-sm md:text-base text-muted-foreground max-w-2xl mx-auto">{subtitle}</p>
      )}
      <div className={`mt-4 h-px w-16 bg-primary ${align === "center" ? "mx-auto" : ""}`} />
    </div>
  );
};

export default SectionHeading;
