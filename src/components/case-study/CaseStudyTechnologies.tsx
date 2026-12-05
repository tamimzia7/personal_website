import { Clock3, Cpu } from "lucide-react";
import type { Project } from "../../data/projects";
import { TechIcon } from "../ui/TechIcon";
import { Reveal } from "../ui/Reveal";
import { CaseStudyHeading } from "./CaseStudyHeading";

export function CaseStudyTechnologies({ project }: { project: Project }) {
  const { technologies, technologyNote } = project.caseStudy;

  return (
    <section className="mt-20 md:mt-24">
      <CaseStudyHeading
        index="02"
        label="Technologies"
        title="The technical foundation."
        description="The verified core stack behind the portfolio. Project-specific tooling is marked for completion rather than guessed."
      />

      <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-7">
          <div className="grid gap-3 sm:grid-cols-2">
            {technologies.map((technology, index) => (
              <Reveal key={technology.name} delay={index * 0.045}>
                <div className="group flex h-full items-center gap-4 border border-ivory/10 bg-charcoal/60 p-4 transition-colors duration-500 hover:border-brass/40 hover:bg-walnut/20">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center border border-ivory/10 text-sand transition-all duration-500 group-hover:border-brass/40 group-hover:text-brass">
                    <TechIcon name={technology.icon} />
                  </span>
                  <div className="min-w-0">
                    <p className="font-serif text-xl leading-none text-ivory transition-colors group-hover:text-brass">
                      {technology.name}
                    </p>
                    <p className="mt-1.5 text-[8px] font-semibold uppercase tracking-[0.18em] text-sand/70">
                      {technology.group}
                    </p>
                  </div>
                  <span className="ml-auto text-[9px] font-semibold tracking-[0.16em] text-sand/50">
                    0{index + 1}
                  </span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5">
          <Reveal delay={0.08}>
            <div className="relative overflow-hidden border border-ivory/10 bg-espresso/60 p-6">
              <div
                className="absolute inset-0 bg-[radial-gradient(ellipse_at_20%_0%,rgba(201,164,107,0.1),transparent_62%)]"
                aria-hidden="true"
              />
              <div className="relative">
                <div className="flex items-center justify-between gap-4">
                  <p className="eyebrow text-brass/75">Core stack</p>
                  <span className="flex items-center gap-2 text-[8px] uppercase tracking-[0.16em] text-sand/60">
                    <Cpu className="h-3.5 w-3.5 text-brass/70" aria-hidden="true" />
                    {String(technologies.length).padStart(2, "0")} technologies
                  </span>
                </div>

                <p className="mt-5 font-serif text-[1.7rem] leading-[1.18] text-ivory">
                  A small stack, used end to end.
                </p>
                <p className="mt-4 text-xs leading-relaxed text-sand">{technologyNote}</p>

                <div className="mt-6 border-t border-ivory/10 pt-4">
                  <p className="text-[9px] font-semibold uppercase tracking-[0.18em] text-sand">
                    Project-specific tooling
                  </p>
                  <p className="mt-2 inline-flex items-center gap-2 text-xs text-ivory-dim">
                    <Clock3 className="h-3.5 w-3.5 text-brass/70" aria-hidden="true" />
                    Pending verification
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
