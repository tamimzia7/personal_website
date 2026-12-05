import type { ReactNode } from "react";
import { Reveal } from "../ui/Reveal";

interface CaseStudyHeadingProps {
  index: string;
  label: string;
  title: ReactNode;
  description?: ReactNode;
}

export function CaseStudyHeading({ index, label, title, description }: CaseStudyHeadingProps) {
  return (
    <div className="mb-10 md:mb-14">
      <Reveal>
        <div className="flex items-center gap-4">
          <span className="eyebrow text-brass">{index}</span>
          <span className="h-px w-10 bg-ivory/20" aria-hidden="true" />
          <span className="eyebrow">{label}</span>
        </div>
      </Reveal>

      <div className="mt-6 grid gap-5 lg:grid-cols-12 lg:items-end lg:gap-10">
        <Reveal delay={0.05} className="lg:col-span-7">
          <h2 className="font-serif text-[clamp(2rem,4.5vw,3.6rem)] leading-[1.04] text-ivory">
            {title}
          </h2>
        </Reveal>
        {description ? (
          <Reveal delay={0.1} className="lg:col-span-5">
            <div className="max-w-md text-sm leading-relaxed text-sand lg:ml-auto">
              {description}
            </div>
          </Reveal>
        ) : null}
      </div>
    </div>
  );
}
