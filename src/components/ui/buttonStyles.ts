import { cn } from "../../lib/cn";

type ButtonVariant = "primary" | "outline" | "ghost";
type ButtonSize = "sm" | "md" | "lg";

const variants: Record<ButtonVariant, string> = {
  primary:
    "bg-bronze text-ink hover:bg-brass border border-bronze hover:border-brass shadow-[0_18px_44px_-24px_rgba(201,164,107,0.85)]",
  outline:
    "border border-ivory/20 text-ivory hover:border-brass/70 hover:text-brass bg-transparent",
  ghost:
    "border border-transparent text-ivory-dim hover:text-ivory bg-transparent",
};

const sizes: Record<ButtonSize, string> = {
  sm: "min-h-10 px-4 text-[11px] tracking-[0.16em]",
  md: "min-h-12 px-6 text-[11px] tracking-[0.18em]",
  lg: "min-h-14 px-8 text-xs tracking-[0.18em]",
};

export function buttonStyles({
  variant = "primary",
  size = "md",
  className,
}: {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
} = {}) {
  return cn(
    "group/button inline-flex items-center justify-center gap-3 rounded-[2px] font-sans font-semibold uppercase transition-all duration-300 ease-out",
    "disabled:pointer-events-none disabled:opacity-45",
    variants[variant],
    sizes[size],
    className,
  );
}
