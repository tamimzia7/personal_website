import type { ReactNode } from "react";
import { cn } from "../../lib/cn";
import { Reveal } from "./Reveal";

interface SectionHeadingProps {
  index: string;
  label: string;
  title: ReactNode;
  description?: ReactNode;
  className?: string;
  titleClassName?: string;
}

export function SectionHeading({
  index,
  label,
  title,
  description,
  className,
  titleClassName,
}: SectionHeadingProps) {
  return (
    <div className={cn("mb-14 md:mb-20", className)}>
      <Reveal>
        <div className="flex items-center gap-4">
          <span className="eyebrow text-brass">{index}</span>
          <span className="h-px w-10 bg-ivory/20" aria-hidden="true" />
          <span className="eyebrow">{label}</span>
        </div>
      </Reveal>

      <div className="mt-7 grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-10">
        <Reveal delay={0.06} className="lg:col-span-7">
          <h2 className={cn("display text-[clamp(2.8rem,6vw,5.2rem)]", titleClassName)}>
            {title}
          </h2>
        </Reveal>
        {description ? (
          <Reveal delay={0.12} className="lg:col-span-5">
            <div className="max-w-md text-[0.95rem] leading-relaxed text-ivory-dim lg:ml-auto lg:pb-2">
              {description}
            </div>
          </Reveal>
        ) : null}
      </div>
    </div>
  );
}
