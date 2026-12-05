import { ArrowUpRight, Clock3, LayoutGrid } from "lucide-react";
import { Link } from "react-router-dom";
import type { Project } from "../../data/projects";
import { Reveal } from "../ui/Reveal";
import { CaseStudyHeading } from "./CaseStudyHeading";

const documentationFields = [
  {
    label: "Implemented feature",
    body: "A confirmed capability from the built product.",
  },
  {
    label: "What it does",
    body: "A plain-language explanation of the user-facing behaviour.",
  },
  {
    label: "Visual evidence",
    body: "A real screenshot from the supplied product assets.",
  },
];

export function CaseStudyFeatures({ project }: { project: Project }) {
  const { features } = project.caseStudy;

  return (
    <section className="mt-20 md:mt-24">
      <CaseStudyHeading
        index="03"
        label="Key features"
        title="Feature cards, held to evidence."
        description="Each feature will be described only after it is confirmed in the built product. Until then, the documentation slots stay visibly open."
      />

      {features.length === 0 ? (
        <div className="grid gap-6 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <div className="relative h-full overflow-hidden border border-ivory/10 bg-espresso/55 p-7 sm:p-9">
              <div
                className="absolute inset-0 bg-[radial-gradient(ellipse_at_15%_0%,rgba(201,164,107,0.1),transparent_58%)]"
                aria-hidden="true"
              />
              <div className="relative">
                <span className="flex h-12 w-12 items-center justify-center border border-brass/25 text-brass">
                  <LayoutGrid className="h-5 w-5" aria-hidden="true" />
                </span>
                <p className="eyebrow mt-8 text-brass/75">Verified only</p>
                <h3 className="mt-4 max-w-md font-serif text-[clamp(1.8rem,3vw,2.6rem)] leading-[1.12] text-ivory">
                  Feature documentation is being prepared.
                </h3>
                <p className="mt-4 max-w-lg text-sm leading-relaxed text-sand">
                  No feature claims are made until the implemented behaviour and its visual
                  evidence can be confirmed. The layout is ready for real feature cards as soon
                  as those notes and screenshots are supplied.
                </p>
                <Link
                  to="/#contact"
                  className="mt-6 inline-flex items-center gap-2 border-b border-brass/40 pb-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-brass transition-colors hover:border-brass hover:text-ivory"
                >
                  Request a feature walkthrough
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-5">
            <div className="grid h-full gap-px border border-ivory/10 bg-ivory/10">
              {documentationFields.map((field, index) => (
                <div key={field.label} className="bg-charcoal/95 p-5">
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-[9px] font-semibold tracking-[0.18em] text-brass/70">
                      0{index + 1}
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-[8px] uppercase tracking-[0.16em] text-sand/70">
                      <Clock3 className="h-3 w-3 text-brass/70" aria-hidden="true" />
                      Pending
                    </span>
                  </div>
                  <p className="mt-3 font-serif text-lg text-ivory">{field.label}</p>
                  <p className="mt-1.5 text-xs leading-relaxed text-sand">{field.body}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2">
          {features.map((feature, index) => (
            <Reveal key={feature.title} delay={index * 0.05}>
              <article className="group h-full overflow-hidden border border-ivory/10 bg-charcoal/55 transition-colors duration-500 hover:border-brass/30">
                {feature.image ? (
                  <div className="aspect-[16/10] overflow-hidden border-b border-ivory/10">
                    <img
                      src={feature.image}
                      alt={feature.alt}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                  </div>
                ) : null}
                <div className="p-6">
                  <span className="text-[9px] font-semibold tracking-[0.18em] text-brass/70">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-3 font-serif text-2xl text-ivory">{feature.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-sand">{feature.description}</p>
                  {feature.tags.length ? (
                    <ul className="mt-4 flex flex-wrap gap-2">
                      {feature.tags.map((tag) => (
                        <li
                          key={tag}
                          className="border border-ivory/10 px-2.5 py-1 text-[8px] uppercase tracking-[0.16em] text-sand/70"
                        >
                          {tag}
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      )}
    </section>
  );
}
