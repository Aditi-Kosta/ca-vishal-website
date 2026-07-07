import { cn } from "@/lib/utils";

type Props = {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  className?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "left",
  className,
}: Props) {
  return (
    <div
      data-reveal
      className={cn(
        "max-w-2xl",
        align === "center" && "mx-auto text-center",
        className
      )}
    >
      {eyebrow && (
        <p className="text-[13px] font-semibold uppercase tracking-[0.08em] text-accent-700">
          {eyebrow}
        </p>
      )}
      <h2 className="mt-3 font-display text-3xl font-medium tracking-tight text-ink-950 sm:text-4xl text-balance">
        {title}
      </h2>
      {subtitle && <p className="mt-4 text-lg leading-relaxed">{subtitle}</p>}
    </div>
  );
}
