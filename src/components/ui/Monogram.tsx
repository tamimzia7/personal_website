import { cn } from "../../lib/cn";

export function Monogram({ className }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "inline-flex h-9 w-9 items-center justify-center border border-brass/35 bg-walnut-deep/70 font-serif text-[15px] leading-none text-ivory",
        className,
      )}
    >
      TZ
    </span>
  );
}

export function Wordmark() {
  return (
    <span className="flex items-center gap-3">
      <Monogram />
      <span className="leading-none">
        <span className="block font-serif text-[19px] tracking-[0.01em] text-ivory">
          Tamim Zia
        </span>
        <span className="mt-1 block font-sans text-[9px] font-semibold uppercase tracking-[0.24em] text-sand">
          Full-Stack Developer
        </span>
      </span>
    </span>
  );
}
