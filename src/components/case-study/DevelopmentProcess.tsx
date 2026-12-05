import { Clock3, Compass, FileText, GitBranch, Scale, Wrench } from "lucide-react";
import type { Project } from "../../data/projects";
import { Reveal } from "../ui/Reveal";
import { CaseStudyHeading } from "./CaseStudyHeading";

const processFields = [
  {
    title: "Technical challenges",
    body: "The constraints, edge cases and hard problems encountered in the build.",
    icon: Compass,
  },
  {
    title: "Implementation approach",
    body: "How the system was structured and how the work was sequenced.",
    icon: GitBranch,
  },
  {
    title: "Solutions",
    body: "The specific fixes and patterns that resolved the challenges.",
    icon: Wrench,
  },
  {
    title: "Key decisions",
    body: "The trade-offs that shaped the final product, with the reasoning behind them.",
    icon: Scale,
  },
];

export function DevelopmentProcess({ project }: { project: Project }) {
  const { process } = project.caseStudy;

  return (
    <section className="mt-20 md:mt-24">
      <CaseStudyHeading
        index="05"
        label="Development process"
        title="How it was built, once verified."
        description="Technical challenges, implementation approach, solutions and decisions will be recorded from real build notes — not reconstructed after the fact."
      />

      {process.length === 0 ? (
        <>
          <Reveal>
            <div className="flex flex-col gap-4 border border-ivory/10 bg-charcoal/55 p-5 sm:flex-row sm:items-center sm:justify-between">
              <p className="flex items-center gap-3 text-sm text-ivory-dim">
                <FileText className="h-4 w-4 shrink-0 text-brass/70" aria-hidden="true" />
                Build notes are being prepared from verified project information.
              </p>
              <span className="inline-flex items-center gap-2 text-[8px] font-semibold uppercase tracking-[0.18em] text-sand/60">
                <Clock3 className="h-3.5 w-3.5" aria-hidden="true" />
                Pending
              </span>
            </div>
          </Reveal>

          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {processFields.map((field, index) => {
              const Icon = field.icon;
              return (
                <Reveal key={field.title} delay={index * 0.05}>
                  <div className="group h-full border border-ivory/10 bg-espresso/40 p-6 transition-colors duration-500 hover:border-brass/25">
                    <div className="flex items-center justify-between gap-4">
                      <span className="flex h-10 w-10 items-center justify-center border border-ivory/10 text-sand transition-colors group-hover:border-brass/30 group-hover:text-brass/80">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <span className="text-[9px] font-semibold tracking-[0.18em] text-brass/60">
                        0{index + 1}
                      </span>
                    </div>
                    <h3 className="mt-6 font-serif text-2xl text-ivory">{field.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-sand">{field.body}</p>
                    <p className="mt-5 inline-flex items-center gap-2 text-[8px] uppercase tracking-[0.16em] text-sand/50">
                      <Clock3 className="h-3 w-3" aria-hidden="true" />
                      Awaiting verified notes
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </>
      ) : (
        <div className="border-t border-ivory/15">
          {process.map((entry, index) => (
            <Reveal key={`${entry.phase}-${entry.title}`} delay={index * 0.05}>
              <div className="grid gap-4 border-b border-ivory/10 py-7 sm:grid-cols-[auto_1fr] sm:gap-8">
                <span className="font-sans text-[10px] font-semibold tracking-[0.2em] text-brass/70">
                  {entry.phase}
                </span>
                <div>
                  <h3 className="font-serif text-2xl text-ivory">{entry.title}</h3>
                  <p className="mt-2 max-w-2xl text-sm leading-relaxed text-sand">{entry.body}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      )}
    </section>
  );
}
