import { ArrowUpRight, Check, Clock3 } from "lucide-react";
import { Link } from "react-router-dom";
import type { Project } from "../../data/projects";
import { CaseStudyHeading } from "./CaseStudyHeading";
import { Reveal } from "../ui/Reveal";

interface BriefCardProps {
  index: string;
  label: string;
  value: string | null;
  pendingText: string;
}

function BriefCard({ index, label, value, pendingText }: BriefCardProps) {
  const complete = value !== null;

  return (
    <div className="bg-charcoal/95 p-5">
      <div className="flex items-start justify-between gap-3">
        <span className="text-[9px] font-semibold tracking-[0.18em] text-brass/70">{index}</span>
        <span className="inline-flex items-center gap-1.5 text-[8px] uppercase tracking-[0.16em] text-sand/70">
          {complete ? (
            <>
              <Check className="h-3 w-3 text-brass/70" aria-hidden="true" />
              Verified
            </>
          ) : (
            <>
              <Clock3 className="h-3 w-3 text-brass/70" aria-hidden="true" />
              Pending
            </>
          )}
        </span>
      </div>
      <p className="mt-3 text-[9px] font-semibold uppercase tracking-[0.18em] text-sand">{label}</p>
      <p className="mt-2 font-serif text-lg leading-snug text-ivory">{value ?? pendingText}</p>
    </div>
  );
}

const documentationStatus = [
  { label: "Project identity", detail: "Verified", complete: true },
  { label: "Overview copy", detail: "Verified", complete: true },
  { label: "Core stack", detail: "Verified", complete: true },
  { label: "Interface screenshots", detail: "Pending", complete: false },
  { label: "Feature notes", detail: "Pending", complete: false },
  { label: "Build decisions", detail: "Pending", complete: false },
];

export function CaseStudyOverview({ project }: { project: Project }) {
  const { brief } = project.caseStudy;

  return (
    <section className="mt-20 md:mt-24">
      <CaseStudyHeading
        index="01"
        label="Project overview"
        title="A considered system, documented honestly."
        description="The verified overview of the project, followed by the brief fields that are still being prepared. No assumptions are made about requirements, users or outcomes."
      />

      <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-7">
          <Reveal>
            <p className="max-w-2xl text-[0.95rem] leading-[1.9] text-ivory-dim">
              {project.caseStudy.overview}
            </p>
          </Reveal>

          <div className="mt-8 grid gap-px overflow-hidden border border-ivory/10 bg-ivory/10 sm:grid-cols-2">
            <Reveal>
              <BriefCard
                index="01"
                label="What it is"
                value={brief.what}
                pendingText="Awaiting verified project description."
              />
            </Reveal>
            <Reveal delay={0.04}>
              <BriefCard
                index="02"
                label="Main purpose"
                value={brief.purpose}
                pendingText="Awaiting verified project purpose."
              />
            </Reveal>
            <Reveal delay={0.08}>
              <BriefCard
                index="03"
                label="Problem it addresses"
                value={brief.problem}
                pendingText="Awaiting verified project brief."
              />
            </Reveal>
            <Reveal delay={0.12}>
              <BriefCard
                index="04"
                label="Intended users"
                value={brief.users}
                pendingText="Awaiting verified user roles."
              />
            </Reveal>
          </div>

          <Reveal delay={0.08}>
            <p className="mt-5 max-w-xl text-xs leading-relaxed text-sand/80">
              The problem statement and intended users are marked as pending because they have
              not been supplied as verified project information. They will be written from
              approved notes, not inferred from the category.
            </p>
          </Reveal>
        </div>

        <aside className="lg:col-span-5">
          <Reveal delay={0.06}>
            <div className="border border-ivory/10 bg-espresso/60 p-6">
              <div className="flex items-center justify-between gap-4">
                <p className="eyebrow text-brass/75">Documentation status</p>
                <span className="text-[8px] uppercase tracking-[0.16em] text-sand/60">
                  Verified only
                </span>
              </div>

              <ul className="mt-5 border-t border-ivory/10">
                {documentationStatus.map((item) => (
                  <li
                    key={item.label}
                    className="flex items-center justify-between gap-4 border-b border-ivory/10 py-3 last:border-b-0"
                  >
                    <span className="text-xs text-ivory-dim">{item.label}</span>
                    <span
                      className={[
                        "inline-flex items-center gap-1.5 text-[8px] font-semibold uppercase tracking-[0.16em]",
                        item.complete ? "text-brass/80" : "text-sand/60",
                      ].join(" ")}
                    >
                      {item.complete ? (
                        <Check className="h-3 w-3" aria-hidden="true" />
                      ) : (
                        <Clock3 className="h-3 w-3" aria-hidden="true" />
                      )}
                      {item.detail}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={0.12}>
            <div className="mt-4 border border-brass/20 bg-walnut/20 p-6">
              <p className="eyebrow text-brass/75">A note on accuracy</p>
              <p className="mt-3 font-serif text-xl leading-snug text-ivory">
                This portfolio does not invent project features, figures or testimonials.
              </p>
              <p className="mt-3 text-xs leading-relaxed text-sand">
                Every detail on this page is either supplied by the developer or explicitly
                marked as pending. If you need the fuller brief now, ask directly.
              </p>
              <Link
                to="/#contact"
                className="mt-5 inline-flex items-center gap-2 text-[9px] font-semibold uppercase tracking-[0.18em] text-brass transition-colors hover:text-ivory"
              >
                Ask directly
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
        </aside>
      </div>
    </section>
  );
}
