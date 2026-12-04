import { ArrowUpRight } from "lucide-react";
import { skills } from "../../data/skills";
import { Reveal } from "../ui/Reveal";
import { SectionHeading } from "../ui/SectionHeading";
import { TechIcon } from "../ui/TechIcon";

export function Skills() {
  return (
    <section id="skills" className="relative scroll-mt-24 border-t border-ivory/10 py-24 md:py-32">
      <div className="shell">
        <SectionHeading
          index="03"
          label="Technical skills"
          title={
            <>
              A focused stack, used <span className="italic text-bronze">end to end</span>.
            </>
          }
          description="Five core technologies, treated as one continuous workflow — from the relational model to the last interaction."
        />

        <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <Reveal>
                <div className="relative overflow-hidden border border-ivory/10 bg-espresso/60 p-7">
                  <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_20%_0%,rgba(201,164,107,0.11),transparent_62%)]" />
                  <div className="relative">
                    <p className="eyebrow text-brass/75">Depth over breadth</p>
                    <p className="mt-5 font-serif text-[1.75rem] leading-[1.2] text-ivory">
                      The stack is small on purpose. Mastery comes from using the same tools
                      with more care, not collecting more of them.
                    </p>
                    <div className="mt-8 flex items-center justify-between border-t border-ivory/10 pt-5">
                      <span className="text-[9px] uppercase tracking-[0.2em] text-sand">
                        Core technologies
                      </span>
                      <span className="font-serif text-2xl italic text-brass/80">
                        0{skills.length}
                      </span>
                    </div>
                  </div>
                </div>
              </Reveal>

              <Reveal delay={0.08}>
                <p className="mt-6 max-w-xs text-xs leading-relaxed text-sand/80">
                  Grouped by where they sit in the system. No proficiency scores, no
                  invented certifications — just the tools this work is built with.
                </p>
              </Reveal>
            </div>
          </div>

          <div className="lg:col-span-8">
            <div className="border-t border-ivory/15">
              {skills.map((skill, index) => (
                <Reveal key={skill.name} delay={index * 0.045}>
                  <div className="group relative border-b border-ivory/12">
                    <div className="absolute inset-0 origin-left scale-x-0 bg-gradient-to-r from-walnut/45 to-transparent transition-transform duration-500 ease-out group-hover:scale-x-100" />
                    <div className="relative grid grid-cols-[auto_1fr] items-start gap-5 px-1 py-7 sm:grid-cols-[auto_auto_1fr_auto] sm:items-center sm:gap-7 sm:px-4">
                      <span className="font-sans text-[10px] font-semibold tracking-[0.18em] text-sand/60 transition-colors group-hover:text-brass/80">
                        0{index + 1}
                      </span>

                      <span className="order-3 col-span-2 flex h-11 w-11 items-center justify-center border border-ivory/10 text-sand transition-all duration-500 group-hover:border-brass/40 group-hover:text-brass sm:order-none sm:col-span-1">
                        <TechIcon name={skill.icon} />
                      </span>

                      <div className="transition-transform duration-500 ease-out group-hover:translate-x-1.5">
                        <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                          <h3 className="font-serif text-[clamp(1.5rem,3vw,2rem)] text-ivory transition-colors group-hover:text-brass">
                            {skill.name}
                          </h3>
                          <span className="text-[9px] font-semibold uppercase tracking-[0.2em] text-sand/60">
                            {skill.group}
                          </span>
                        </div>
                        <p className="mt-2 max-w-md text-sm leading-relaxed text-sand">
                          {skill.note}
                        </p>
                      </div>

                      <ArrowUpRight className="hidden h-4 w-4 -translate-x-1 text-brass/0 transition-all duration-500 group-hover:translate-x-0 group-hover:text-brass/80 sm:block" />
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>

            <Reveal delay={0.1}>
              <div className="mt-8 flex flex-col gap-3 border border-ivory/10 bg-charcoal/50 p-5 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-xs leading-relaxed text-sand">
                  Working knowledge is shown through the work itself. Explore the projects
                  to see the stack in context.
                </p>
                <a
                  href="#projects"
                  className="inline-flex shrink-0 items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-brass transition-colors hover:text-ivory"
                >
                  View projects
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
