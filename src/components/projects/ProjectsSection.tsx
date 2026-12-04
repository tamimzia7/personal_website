import { useInView } from "framer-motion";
import { ArrowUpRight, Hand, MousePointer2, Sparkles } from "lucide-react";
import { Suspense, lazy, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { projects } from "../../data/projects";
import { useMediaQuery } from "../../hooks/useMediaQuery";
import { DoorFallback } from "./DoorFallback";
import { SceneErrorBoundary } from "./SceneErrorBoundary";
import { Reveal } from "../ui/Reveal";
import { SectionHeading } from "../ui/SectionHeading";

const DoorScene = lazy(() => import("./three/DoorScene"));

function DoorLoading() {
  return (
    <div className="flex h-full items-center justify-center bg-[radial-gradient(ellipse_at_50%_30%,rgba(176,125,82,0.09),transparent_65%)]">
      <div className="flex flex-col items-center gap-5">
        <div className="flex items-end gap-3" aria-hidden="true">
          {[0, 1, 2, 3].map((item) => (
            <div
              key={item}
              className="h-20 w-10 border border-brass/20 bg-gradient-to-b from-walnut/30 to-transparent"
            />
          ))}
        </div>
        <p className="text-[9px] font-semibold uppercase tracking-[0.24em] text-sand/70">
          Preparing the exhibition
        </p>
      </div>
    </div>
  );
}

function DoorGalleryFallback({ animate }: { animate: boolean }) {
  return (
    <div className="grid grid-cols-2 gap-x-4 gap-y-8 p-4 sm:gap-x-6 sm:p-6 lg:grid-cols-4">
      {projects.map((project, index) => (
        <DoorFallback key={project.slug} project={project} index={index} animate={animate} />
      ))}
    </div>
  );
}

export function ProjectsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { once: true, margin: "240px 0px" });
  const desktop = useMediaQuery("(min-width: 1024px) and (hover: hover) and (pointer: fine)");
  const reduce = useMediaQuery("(prefers-reduced-motion: reduce)");
  const [hoveredSlug, setHoveredSlug] = useState<string | null>(null);
  const navigate = useNavigate();
  const use3D = desktop && !reduce;

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="relative scroll-mt-24 border-t border-ivory/10 py-24 md:py-32"
    >
      <div className="shell">
        <SectionHeading
          index="02"
          label="Selected work"
          title={
            <>
              Four doors. <span className="italic text-bronze">Four projects.</span>
            </>
          }
          description="A small architectural exhibition of selected full-stack work. Each door opens a project; each project has its own material, rhythm and story."
        />

        <Reveal delay={0.08}>
          <div className="relative overflow-hidden border border-ivory/10 bg-charcoal/80">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-ivory/10 px-4 py-3 sm:px-5">
              <div className="flex items-center gap-2.5">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inline-flex h-full w-full rounded-full bg-brass opacity-40 [animation:doorPulse_3.5s_ease-in-out_infinite]" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-brass" />
                </span>
                <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-sand">
                  Interactive exhibition
                </p>
              </div>
              <div className="flex items-center gap-4 text-[9px] uppercase tracking-[0.16em] text-sand/60">
                {use3D ? (
                  <span className="hidden items-center gap-1.5 sm:flex">
                    <MousePointer2 className="h-3 w-3" aria-hidden="true" />
                    Hover to illuminate
                  </span>
                ) : null}
                <span className="flex items-center gap-1.5">
                  <Hand className="h-3 w-3" aria-hidden="true" />
                  Select to open
                </span>
              </div>
            </div>

            {use3D ? (
              <div className="relative h-[clamp(480px,56vw,650px)]">
                {inView ? (
                  <SceneErrorBoundary
                    fallback={
                      <div className="h-full overflow-y-auto no-scrollbar">
                        <DoorGalleryFallback animate={!reduce} />
                      </div>
                    }
                  >
                    <Suspense fallback={<DoorLoading />}>
                      <div className="absolute inset-0" aria-hidden="true">
                        <DoorScene
                          hoveredSlug={hoveredSlug}
                          onHover={setHoveredSlug}
                          onOpen={(slug) => navigate(`/projects/${slug}`)}
                        />
                      </div>
                    </Suspense>
                  </SceneErrorBoundary>
                ) : (
                  <DoorLoading />
                )}
              </div>
            ) : (
              <div>
                <DoorGalleryFallback animate={!reduce} />
                <div className="flex items-center gap-2 border-t border-ivory/10 px-4 py-3 text-[9px] uppercase tracking-[0.16em] text-sand/60 sm:px-6">
                  <Sparkles className="h-3 w-3" aria-hidden="true" />
                  {reduce
                    ? "Reduced motion is on — doors link directly to each project."
                    : "A touch-friendly door gallery for smaller screens."}
                </div>
              </div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-ivory/10 px-4 py-3 text-[8px] uppercase tracking-[0.18em] text-sand/50 sm:px-5">
              <span>Materia — walnut · brass · lime plaster</span>
              <span>Object — four interactive doors</span>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.12}>
          <div className="mt-6 hidden grid-cols-2 gap-px overflow-hidden border border-ivory/10 bg-ivory/10 lg:grid lg:grid-cols-4">
            {projects.map((project) => (
              <a
                key={project.slug}
                href={`/projects/${project.slug}`}
                onMouseEnter={() => setHoveredSlug(project.slug)}
                onMouseLeave={() => setHoveredSlug(null)}
                onFocus={() => setHoveredSlug(project.slug)}
                onBlur={() => setHoveredSlug(null)}
                onClick={(event) => {
                  event.preventDefault();
                  navigate(`/projects/${project.slug}`);
                }}
                className="group flex flex-col justify-between gap-6 bg-charcoal/95 p-5 transition-colors duration-500 hover:bg-walnut/25"
              >
                <div className="flex items-start justify-between gap-3">
                  <span className="text-[9px] font-semibold tracking-[0.2em] text-brass/70">
                    {project.number}
                  </span>
                  <ArrowUpRight className="h-4 w-4 -translate-x-1 text-sand/50 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:text-brass group-hover:opacity-100" />
                </div>
                <div>
                  <h3 className="font-serif text-xl text-ivory transition-colors group-hover:text-brass">
                    {project.name}
                  </h3>
                  <p className="mt-1.5 text-[9px] uppercase tracking-[0.16em] text-sand/80">
                    {project.category}
                  </p>
                </div>
              </a>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
