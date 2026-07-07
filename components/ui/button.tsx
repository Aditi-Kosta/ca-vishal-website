import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "ghost" | "onDarkSolid" | "onDarkGhost";
type Size = "sm" | "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2 rounded-lg font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-600 focus-visible:ring-offset-2 focus-visible:ring-offset-cream-50";

const variants: Record<Variant, string> = {
  primary: "bg-ink-900 text-white hover:bg-ink-950 hover:-translate-y-px shadow-xs",
  secondary:
    "border border-ink-900/20 text-ink-900 bg-transparent hover:bg-ink-900/5",
  ghost: "text-accent-700 hover:text-accent-600",
  onDarkSolid:
    "bg-white text-ink-950 hover:bg-cream-100 hover:-translate-y-px focus-visible:ring-offset-ink-950",
  onDarkGhost:
    "border border-white/30 text-white hover:bg-white/10 focus-visible:ring-offset-ink-950",
};

const sizes: Record<Size, string> = {
  sm: "h-9 px-4 text-sm",
  md: "h-10 px-5 text-sm",
  lg: "h-12 px-6 text-base",
};

export function buttonClasses(
  variant: Variant = "primary",
  size: Size = "md",
  className?: string
) {
  return cn(base, variants[variant], sizes[size], className);
}
