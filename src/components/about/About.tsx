import { site } from "../../data/site";
import { Reveal } from "../ui/Reveal";
import { SectionHeading } from "../ui/SectionHeading";
import { AboutArtwork } from "./AboutArtwork";

const principles = [
  {
    title: "Structure first",
    body: "Data, routes and states are resolved before the surface is polished. A calm interface usually starts with a sound system underneath.",
  },
  {
    title: "Quiet interfaces",
    body: "Every element has to earn its place. I favour clear hierarchy, honest materials and details that reward attention rather than demand it.",
  },
  {
    title: "Built to last",
    body: "Readable code, deliberate boundaries and maintainable foundations — so the work can keep evolving after launch.",
  },
];

export function About() {
  return (
    <section id="about" className="relative scroll-mt-24 border-t border-ivory/10 py-24 md:py-32">
      <div className="shell">
        <SectionHeading
          index="01"
          label="About"
          title={
            <>
              A developer with a <span className="italic text-bronze">draughtsman&apos;s</span> eye.
            </>
          }
          description="I care about how a product is put together as much as how it feels to use — the architecture beneath, and the atmosphere above."
        />

        <div className="grid gap-14 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <Reveal>
              <p className="font-serif text-[clamp(1.65rem,3vw,2.4rem)] leading-[1.18] text-ivory">
                I build full-stack web applications with a bias toward clarity, restraint
                and materials that age well.
              </p>
            </Reveal>

            <Reveal delay={0.06}>
              <div className="mt-8 max-w-2xl space-y-5 text-[0.95rem] leading-[1.85] text-ivory-dim">
                <p>
                  My work sits between the database and the browser. On the server, that
                  means Laravel and PHP with MySQL as a considered relational foundation.
                  On the client, it means modern JavaScript and TypeScript — interfaces
                  that are measured, responsive and quietly precise.
                </p>
                <p>
                  I am drawn to the architectural side of software: how information is
                  organised, how flows connect, and how a product holds together when it is
                  used in the real world. The visible surface matters, but it is never
                  decoration for its own sake.
                </p>
              </div>
            </Reveal>

            <div className="mt-12 border-t border-ivory/10">
              {principles.map((principle, index) => (
                <Reveal key={principle.title} delay={index * 0.05}>
                  <div className="grid gap-4 border-b border-ivory/10 py-6 sm:grid-cols-[auto_1fr] sm:gap-8">
                    <span className="font-sans text-[10px] font-semibold tracking-[0.2em] text-brass/70">
                      0{index + 1}
                    </span>
                    <div>
                      <h3 className="font-serif text-xl text-ivory">{principle.title}</h3>
                      <p className="mt-2 max-w-lg text-sm leading-relaxed text-sand">
                        {principle.body}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <Reveal delay={0.1}>
              <AboutArtwork />
            </Reveal>

            <Reveal delay={0.16}>
              <dl className="mt-6 grid grid-cols-2 border border-ivory/10">
                <div className="border-r border-ivory/10 p-5">
                  <dt className="text-[9px] font-semibold uppercase tracking-[0.2em] text-sand">
                    Discipline
                  </dt>
                  <dd className="mt-2 text-sm text-ivory">Full-stack development</dd>
                </div>
                <div className="p-5">
                  <dt className="text-[9px] font-semibold uppercase tracking-[0.2em] text-sand">
                    Core stack
                  </dt>
                  <dd className="mt-2 text-sm leading-relaxed text-ivory">
                    Laravel · PHP · JS · TS · MySQL
                  </dd>
                </div>
                <div className="col-span-2 border-t border-ivory/10 p-5">
                  <dt className="text-[9px] font-semibold uppercase tracking-[0.2em] text-sand">
                    Portfolio
                  </dt>
                  <dd className="mt-2 flex items-center justify-between gap-4 text-sm text-ivory">
                    <span>Selected work & studies</span>
                    <span className="font-serif italic text-brass">{site.copyrightYear}</span>
                  </dd>
                </div>
              </dl>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
