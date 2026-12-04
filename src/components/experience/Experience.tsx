import { ArrowRight, Download, FileText, LockKeyhole } from "lucide-react";
import { site } from "../../data/site";
import { buttonStyles } from "../ui/buttonStyles";
import { Reveal } from "../ui/Reveal";
import { SectionHeading } from "../ui/SectionHeading";

const timelineItems = [
  "Roles, teams and responsibilities",
  "Selected contributions and systems",
  "Dates, context and references",
];

export function Experience() {
  return (
    <section id="experience" className="relative scroll-mt-24 border-t border-ivory/10 py-24 md:py-32">
      <div className="shell">
        <SectionHeading
          index="04"
          label="Experience & education"
          title={
            <>
              A record built on <span className="italic text-bronze">verified work.</span>
            </>
          }
          description="Professional history is being prepared with the same care as the work itself. Verified roles, dates and academic details will be published here — never approximated."
        />

        <div className="grid gap-6 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <div className="relative overflow-hidden border border-ivory/10 bg-espresso/55">
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_15%_0%,rgba(201,164,107,0.1),transparent_58%)]" />
              <div className="relative p-7 sm:p-10">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <span className="flex h-11 w-11 items-center justify-center border border-brass/25 text-brass">
                      <FileText className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="eyebrow text-brass/75">Professional experience</p>
                      <p className="mt-1 text-[10px] uppercase tracking-[0.16em] text-sand/70">
                        Documentation in preparation
                      </p>
                    </div>
                  </div>
                  <span className="border border-ivory/10 px-3 py-1.5 text-[8px] font-semibold uppercase tracking-[0.18em] text-sand">
                    Verified only
                  </span>
                </div>

                <h3 className="mt-10 max-w-xl font-serif text-[clamp(1.8rem,3.4vw,2.6rem)] leading-[1.15] text-ivory">
                  The full timeline will be published here once every role, date and
                  responsibility is confirmed.
                </h3>

                <p className="mt-5 max-w-lg text-sm leading-relaxed text-sand">
                  Until then, the downloadable CV and a direct conversation are the most
                  reliable ways to understand the professional record. No placeholder
                  titles or invented dates appear on this page.
                </p>

                <ul className="mt-9 grid gap-px overflow-hidden border border-ivory/10 bg-ivory/10 sm:grid-cols-3">
                  {timelineItems.map((item, index) => (
                    <li key={item} className="bg-charcoal/95 p-4">
                      <span className="text-[9px] font-semibold tracking-[0.18em] text-brass/70">
                        0{index + 1}
                      </span>
                      <p className="mt-2 text-[11px] leading-relaxed text-ivory-dim">{item}</p>
                    </li>
                  ))}
                </ul>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <a href={site.cvPath} download className={buttonStyles({ variant: "primary", size: "md" })}>
                    <Download className="h-4 w-4" aria-hidden="true" />
                    Download CV
                  </a>
                  <a href="#contact" className={buttonStyles({ variant: "outline", size: "md" })}>
                    Request details
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </Reveal>

          <div className="flex flex-col gap-6 lg:col-span-5">
            <Reveal delay={0.06}>
              <div className="border border-ivory/10 bg-charcoal/55 p-7">
                <div className="flex items-center justify-between gap-4">
                  <p className="eyebrow text-brass/75">Education</p>
                  <LockKeyhole className="h-4 w-4 text-sand/60" aria-hidden="true" />
                </div>
                <h3 className="mt-6 font-serif text-3xl leading-tight text-ivory">
                  Academic details, on request.
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-sand">
                  Rather than publish unverified qualifications, education history is shared
                  directly and included in the full CV.
                </p>
                <div className="mt-7 flex items-center justify-between border-t border-ivory/10 pt-5">
                  <span className="text-[9px] uppercase tracking-[0.18em] text-sand/60">
                    Status
                  </span>
                  <span className="font-serif text-lg italic text-brass/80">Available on request</span>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.12}>
              <div className="relative overflow-hidden border border-brass/20 bg-walnut/25 p-7">
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_80%_100%,rgba(201,164,107,0.14),transparent_64%)]" />
                <div className="relative">
                  <p className="eyebrow text-brass/75">A direct conversation</p>
                  <p className="mt-4 font-serif text-2xl leading-snug text-ivory">
                    The best context often comes from a conversation, not a timeline.
                  </p>
                  <a
                    href="#contact"
                    className="mt-6 inline-flex items-center gap-2 border-b border-brass/40 pb-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-brass transition-colors hover:border-brass hover:text-ivory"
                  >
                    Start a conversation
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
